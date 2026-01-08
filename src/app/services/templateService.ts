/**
 * Template Service - Operations for using templates
 * Handles template usage, variable replacement, and document creation
 */

import { useDocumentStore } from '../stores/documentStore';
import { useTemplateStore, type Template, type TemplateCategory } from '../stores/templateStore';

// Variable extraction regex
const VARIABLE_REGEX = /\{\{(\w+)\}\}/g;

/**
 * Extract all variables from template content
 */
export function extractVariables(content: string): string[] {
  const variables: string[] = [];
  let match;
  while ((match = VARIABLE_REGEX.exec(content)) !== null) {
    if (!variables.includes(match[1])) {
      variables.push(match[1]);
    }
  }
  return variables;
}

/**
 * Replace variables in template content
 */
export function replaceVariables(
  content: string,
  values: Record<string, string>
): string {
  return content.replace(VARIABLE_REGEX, (match, variable) => {
    return values[variable] ?? match;
  });
}

/**
 * Map template category to document category
 */
function mapCategory(templateCategory: TemplateCategory): 'api' | 'product' | 'technical' | 'legal' | 'other' {
  switch (templateCategory) {
    case 'api':
      return 'api';
    case 'product':
    case 'startup':
      return 'product';
    case 'technical':
    case 'sop':
      return 'technical';
    case 'legal':
    case 'invoice':
      return 'legal';
    default:
      return 'other';
  }
}

/**
 * Create a new document from a template
 */
export function createDocumentFromTemplate(
  template: Template,
  customTitle?: string,
  variableValues?: Record<string, string>,
  folderId?: string | null
): string {
  const documentStore = useDocumentStore.getState();
  const templateStore = useTemplateStore.getState();

  // Process content with variables if provided
  let processedContent = template.content;
  if (variableValues) {
    processedContent = replaceVariables(template.content, variableValues);
  }

  // Create the document
  const newDoc = documentStore.addDocument({
    title: customTitle || template.name,
    content: processedContent,
    category: mapCategory(template.category),
    tags: [...template.tags, 'from-template', template.id],
    folderId: folderId ?? undefined,
  });

  // Track template usage
  templateStore.trackUsage(template.id);
  templateStore.incrementDownloads(template.id);

  return newDoc.id;
}

/**
 * Preview template with sample data
 */
export function previewTemplateWithSampleData(template: Template): string {
  const sampleValues: Record<string, string> = {
    // Common
    company_name: 'VSPEC Technologies Inc.',
    client_name: 'Acme Corporation',
    date: new Date().toLocaleDateString('en-US'),
    invoice_number: 'INV-2024-001',

    // Invoice related
    company_address: '123 Innovation Drive, San Francisco, CA 94105',
    company_phone: '+1 (555) 123-4567',
    company_email: 'contact@vspec.app',
    tax_id: 'US-12-3456789',
    client_address: '456 Enterprise Blvd, New York, NY 10001',
    client_contact: 'John Smith',
    client_email: 'client@example.com',
    subtotal: '50,000.00',
    tax: '3,000.00',
    tax_rate: '6',
    total: '53,000.00',

    // Legal related
    party_a_name: 'First Party Company',
    party_b_name: 'Second Party Company',
    signing_date: new Date().toLocaleDateString('en-US'),
    agreement_number: 'AGR-2024-001',

    // Service
    service_description: 'Software Development and Technical Consulting Services',
    start_date: new Date().toLocaleDateString('en-US'),
    end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US'),

    // App/Privacy
    app_name: 'VSPEC',
    last_updated: new Date().toLocaleDateString('en-US'),
    min_age: '14',
    data_location: 'United States',
    contact_email: 'privacy@vspec.app',
    contact_address: '123 Innovation Drive, San Francisco, CA 94105',
    contact_phone: '+1 (800) 555-VSPEC',
  };

  return replaceVariables(template.content, sampleValues);
}

/**
 * Get popular templates
 */
export function getPopularTemplates(limit: number = 6): Template[] {
  const { templates } = useTemplateStore.getState();
  return [...templates]
    .sort((a, b) => b.downloads - a.downloads)
    .slice(0, limit);
}

/**
 * Get recently used templates
 */
export function getRecentTemplates(): Template[] {
  const { templates, userTemplates, recentlyUsed } = useTemplateStore.getState();
  const allTemplates = [...templates, ...userTemplates];
  return recentlyUsed
    .map(id => allTemplates.find(t => t.id === id))
    .filter((t): t is Template => t !== undefined);
}

/**
 * Get templates by subcategory
 */
export function getTemplatesBySubcategory(
  category: TemplateCategory,
  subcategory: string
): Template[] {
  const { templates, userTemplates } = useTemplateStore.getState();
  return [...templates, ...userTemplates].filter(
    t => t.category === category && t.subcategory === subcategory
  );
}

/**
 * Get free templates only
 */
export function getFreeTemplates(): Template[] {
  const { templates, userTemplates } = useTemplateStore.getState();
  return [...templates, ...userTemplates].filter(t => t.isFree);
}

/**
 * Get template statistics
 */
export function getTemplateStats() {
  const { templates, userTemplates, installedTemplateIds, recentlyUsed } = useTemplateStore.getState();
  const allTemplates = [...templates, ...userTemplates];

  return {
    total: allTemplates.length,
    free: allTemplates.filter(t => t.isFree).length,
    paid: allTemplates.filter(t => !t.isFree).length,
    installed: installedTemplateIds.size,
    recentlyUsedCount: recentlyUsed.length,
    byCategory: {
      invoice: allTemplates.filter(t => t.category === 'invoice').length,
      legal: allTemplates.filter(t => t.category === 'legal').length,
      api: allTemplates.filter(t => t.category === 'api').length,
      product: allTemplates.filter(t => t.category === 'product').length,
      technical: allTemplates.filter(t => t.category === 'technical').length,
      sop: allTemplates.filter(t => t.category === 'sop').length,
      startup: allTemplates.filter(t => t.category === 'startup').length,
    },
  };
}
