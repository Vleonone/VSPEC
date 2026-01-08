/**
 * Document Template Library - Inspired by Copy.ai's template system
 * Pre-built templates for common documentation types
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { logger } from '../../lib/logger';
import { 
  FileText, 
  Code, 
  BookOpen, 
  Target, 
  Users, 
  Zap,
  Search,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  category: 'technical' | 'business' | 'product' | 'operations';
  icon: any;
  fields: string[];
  estimatedTime: string;
  popular: boolean;
}

const TEMPLATES: Template[] = [
  {
    id: 'api-reference',
    name: 'API Reference Documentation',
    description: 'Complete API documentation with endpoints, parameters, and examples',
    category: 'technical',
    icon: Code,
    fields: ['Endpoints', 'Authentication', 'Request/Response', 'Error Codes', 'Rate Limits'],
    estimatedTime: '15 min',
    popular: true,
  },
  {
    id: 'user-guide',
    name: 'User Guide',
    description: 'Step-by-step guide for end users with screenshots and tutorials',
    category: 'product',
    icon: BookOpen,
    fields: ['Getting Started', 'Features', 'Tutorials', 'Troubleshooting', 'FAQs'],
    estimatedTime: '20 min',
    popular: true,
  },
  {
    id: 'release-notes',
    name: 'Release Notes',
    description: 'Product updates, new features, and bug fixes announcement',
    category: 'product',
    icon: Sparkles,
    fields: ['Version', 'New Features', 'Improvements', 'Bug Fixes', 'Breaking Changes'],
    estimatedTime: '10 min',
    popular: false,
  },
  {
    id: 'technical-spec',
    name: 'Technical Specification',
    description: 'Detailed technical requirements and architecture documentation',
    category: 'technical',
    icon: Target,
    fields: ['Overview', 'Requirements', 'Architecture', 'Data Models', 'Security'],
    estimatedTime: '30 min',
    popular: false,
  },
  {
    id: 'onboarding',
    name: 'Employee Onboarding',
    description: 'Complete onboarding guide for new team members',
    category: 'operations',
    icon: Users,
    fields: ['Welcome', 'Company Culture', 'Tools & Access', 'First Week Plan', 'Resources'],
    estimatedTime: '25 min',
    popular: true,
  },
  {
    id: 'sop',
    name: 'Standard Operating Procedure',
    description: 'Step-by-step process documentation for recurring tasks',
    category: 'operations',
    icon: FileText,
    fields: ['Purpose', 'Scope', 'Procedure Steps', 'Responsibilities', 'References'],
    estimatedTime: '20 min',
    popular: false,
  },
  {
    id: 'product-brief',
    name: 'Product Brief',
    description: 'Product vision, strategy, and requirements document',
    category: 'business',
    icon: Target,
    fields: ['Vision', 'Target Audience', 'Features', 'Success Metrics', 'Timeline'],
    estimatedTime: '15 min',
    popular: true,
  },
  {
    id: 'troubleshooting',
    name: 'Troubleshooting Guide',
    description: 'Common issues and their solutions for support teams',
    category: 'technical',
    icon: Zap,
    fields: ['Common Issues', 'Diagnostics', 'Solutions', 'Escalation', 'Preventive Tips'],
    estimatedTime: '18 min',
    popular: false,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Templates', color: 'var(--text-muted)' },
  { id: 'technical', label: 'Technical', color: '#7C85ED' },
  { id: 'business', label: 'Business', color: '#F59E0B' },
  { id: 'product', label: 'Product', color: '#10B981' },
  { id: 'operations', label: 'Operations', color: '#8B5CF6' },
];

export default function DocumentTemplateLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const filteredTemplates = TEMPLATES.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUseTemplate = (template: Template) => {
    setSelectedTemplate(template);
    // In real implementation, this would navigate to editor with template
    logger.debug('Using template:', template.id);
  };

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '20px',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '24px',
          borderBottom: '1px solid var(--color-border)',
          background: 'linear-gradient(135deg, #F0FFF4 0%, #FFFFFF 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FileText size={20} color="white" />
          </div>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '20px',
                color: 'var(--text-primary)',
                margin: 0,
              }}
            >
              Document Templates
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                color: 'var(--text-secondary)',
                margin: 0,
              }}
            >
              Start with pre-built templates powered by AI
            </p>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)',
            }}
          />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px 12px 44px',
              borderRadius: '12px',
              border: '1px solid var(--color-border)',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              color: 'var(--text-primary)',
              outline: 'none',
              background: 'white',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'var(--text-accent)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border)';
            }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div
        style={{
          padding: '16px 24px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '100px',
              border: `1px solid ${selectedCategory === category.id ? category.color : 'var(--color-border)'}`,
              background: selectedCategory === category.id ? `${category.color}15` : 'white',
              color: selectedCategory === category.id ? category.color : 'var(--text-secondary)',
              fontFamily: 'var(--font-sans)',
              fontWeight: selectedCategory === category.id ? 600 : 500,
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div style={{ padding: '24px' }}>
        {filteredTemplates.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: 'var(--text-secondary)',
            }}
          >
            <FileText size={48} style={{ opacity: 0.3, margin: '0 auto 16px' }} />
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '16px' }}>
              No templates found matching your search
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
            {filteredTemplates.map((template) => {
              const Icon = template.icon;
              const categoryColor = CATEGORIES.find((c) => c.id === template.category)?.color || '#6B7280';

              return (
                <motion.div
                  key={template.id}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleUseTemplate(template)}
                  style={{
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid var(--color-border)',
                    background: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Popular Badge */}
                  {template.popular && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        padding: '4px 10px',
                        borderRadius: '100px',
                        background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
                        color: 'white',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}
                    >
                      Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: `${categoryColor}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px',
                    }}
                  >
                    <Icon size={24} color={categoryColor} />
                  </div>

                  {/* Content */}
                  <h4
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 600,
                      fontSize: '16px',
                      color: 'var(--text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {template.name}
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      color: 'var(--text-secondary)',
                      marginBottom: '16px',
                      lineHeight: '1.5',
                    }}
                  >
                    {template.description}
                  </p>

                  {/* Fields */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {template.fields.slice(0, 3).map((field) => (
                      <span
                        key={field}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          background: 'var(--color-bg-base)',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '12px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {field}
                      </span>
                    ))}
                    {template.fields.length > 3 && (
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          background: 'var(--color-bg-base)',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '12px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        +{template.fields.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      ⏱️ {template.estimatedTime}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: categoryColor,
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: 600,
                      }}
                    >
                      Use Template <ChevronRight size={16} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
