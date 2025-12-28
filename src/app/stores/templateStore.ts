/**
 * Template Store - Template State Management
 * Manages template data, categories, and usage tracking
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Template category types
export type TemplateCategory =
  | 'invoice'
  | 'legal'
  | 'api'
  | 'product'
  | 'technical'
  | 'sop'
  | 'startup';

// Template interface
export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  subcategory?: string;
  description: string;
  content: string;
  author: string;
  downloads: number;
  rating: number;
  price: number;
  isFree: boolean;
  isOfficial: boolean;
  tags: string[];
  variables?: string[];
  previewImage?: string;
  createdAt: number;
  updatedAt: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

// Template state interface
interface TemplateState {
  templates: Template[];
  userTemplates: Template[];
  installedTemplateIds: Set<string>;
  recentlyUsed: string[];

  getTemplateById: (id: string) => Template | undefined;
  getTemplatesByCategory: (category: TemplateCategory) => Template[];
  searchTemplates: (query: string) => Template[];
  installTemplate: (id: string) => void;
  uninstallTemplate: (id: string) => void;
  trackUsage: (id: string) => void;
  incrementDownloads: (id: string) => void;

  addUserTemplate: (template: Omit<Template, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateUserTemplate: (id: string, updates: Partial<Template>) => void;
  deleteUserTemplate: (id: string) => void;
}

// ============ INVOICE TEMPLATES ============

const invoiceTemplates: Template[] = [
  {
    id: 'invoice-tech',
    name: 'Technology & IT Invoice',
    category: 'invoice',
    subcategory: 'tech',
    description: 'Professional invoice template for technology companies, software services, and IT consulting',
    author: 'VSPEC Official',
    downloads: 8420,
    rating: 4.9,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Invoice', 'Tech', 'IT', 'Software'],
    variables: ['company_name', 'client_name', 'invoice_number', 'date', 'due_date', 'items', 'subtotal', 'tax', 'total'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# INVOICE

---

## From
**{{company_name}}**
Address: {{company_address}}
Phone: {{company_phone}}
Email: {{company_email}}
Tax ID: {{tax_id}}

---

## Bill To
**{{client_name}}**
Address: {{client_address}}
Contact: {{client_contact}}
Email: {{client_email}}

---

## Invoice Details

| Invoice # | Date | Due Date | Payment Method |
|-----------|------|----------|----------------|
| {{invoice_number}} | {{date}} | {{due_date}} | {{payment_method}} |

---

## Services

| Description | Unit | Qty | Unit Price | Amount |
|-------------|------|-----|------------|--------|
| Software Development Services | Day | {{qty_1}} | \${{price_1}} | \${{amount_1}} |
| System Maintenance | Month | {{qty_2}} | \${{price_2}} | \${{amount_2}} |
| Technical Consulting | Hour | {{qty_3}} | \${{price_3}} | \${{amount_3}} |

---

## Summary

| Item | Amount |
|------|--------|
| Subtotal | \${{subtotal}} |
| Tax ({{tax_rate}}%) | \${{tax}} |
| **Total Due** | **\${{total}}** |

---

## Payment Information

**Bank Name:** {{bank_name}}
**Account Name:** {{account_name}}
**Account Number:** {{bank_account}}

---

## Notes
{{notes}}

---

*Thank you for your business!*
`,
  },
  {
    id: 'invoice-retail',
    name: 'Retail & E-commerce Invoice',
    category: 'invoice',
    subcategory: 'retail',
    description: 'Invoice template optimized for retail stores and e-commerce businesses',
    author: 'VSPEC Official',
    downloads: 6850,
    rating: 4.8,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Invoice', 'Retail', 'E-commerce', 'Sales'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# SALES INVOICE

---

## Seller
**{{company_name}}**
Store Address: {{store_address}}
Customer Service: {{service_hotline}}
Website: {{website}}

---

## Buyer
**{{client_name}}**
Shipping Address: {{shipping_address}}
Phone: {{client_phone}}

---

## Order Information

| Invoice # | Order # | Order Date | Ship Date |
|-----------|---------|------------|-----------|
| {{invoice_number}} | {{order_number}} | {{order_date}} | {{ship_date}} |

---

## Products

| Product Name | SKU | Qty | Unit Price | Subtotal |
|--------------|-----|-----|------------|----------|
| {{product_1}} | {{sku_1}} | {{qty_1}} | \${{price_1}} | \${{amount_1}} |
| {{product_2}} | {{sku_2}} | {{qty_2}} | \${{price_2}} | \${{amount_2}} |
| {{product_3}} | {{sku_3}} | {{qty_3}} | \${{price_3}} | \${{amount_3}} |

---

## Cost Breakdown

| Item | Amount |
|------|--------|
| Product Subtotal | \${{subtotal}} |
| Shipping | \${{shipping_fee}} |
| Discount | -\${{discount}} |
| Tax | \${{tax}} |
| **Total Paid** | **\${{total}}** |

---

## Shipping Info
**Carrier:** {{courier}}
**Tracking Number:** {{tracking_number}}

---

## Returns & Exchanges
- 7-day no-questions-asked returns
- 15-day warranty for quality issues
- Customer Service: {{service_hotline}}

---

*Thank you for your purchase!*
`,
  },
  {
    id: 'invoice-service',
    name: 'Professional Services Invoice',
    category: 'invoice',
    subcategory: 'service',
    description: 'Invoice for consulting, professional services, and freelance work',
    author: 'VSPEC Official',
    downloads: 5230,
    rating: 4.7,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Invoice', 'Consulting', 'Services', 'Freelance'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# SERVICE INVOICE

---

## Service Provider
**{{provider_name}}**
{{provider_title}}
Address: {{provider_address}}
Phone: {{provider_phone}}
Email: {{provider_email}}

---

## Client
**{{client_company}}**
Contact: {{client_contact}}
Address: {{client_address}}
Email: {{client_email}}

---

## Invoice Details

| Invoice # | Project ID | Invoice Date | Due Date |
|-----------|------------|--------------|----------|
| {{invoice_number}} | {{project_id}} | {{invoice_date}} | {{due_date}} |

---

## Services Rendered

### Project: {{project_name}}

| Service Description | Time | Rate | Amount |
|---------------------|------|------|--------|
| {{service_1}} | {{hours_1}} hrs | \${{rate_1}}/hr | \${{amount_1}} |
| {{service_2}} | {{hours_2}} hrs | \${{rate_2}}/hr | \${{amount_2}} |
| {{service_3}} | Fixed Fee | - | \${{amount_3}} |

---

## Total

| Item | Amount |
|------|--------|
| Services Subtotal | \${{subtotal}} |
| Travel Expenses | \${{travel_expense}} |
| Other Expenses | \${{other_expense}} |
| Tax ({{tax_rate}}%) | \${{tax}} |
| **Total Due** | **\${{total}}** |

---

## Payment Instructions
{{payment_instructions}}

---

## Service Confirmation
Services listed on this invoice have been completed as agreed.

Client Signature: _________________ Date: _____________

---

*Thank you for choosing our services!*
`,
  },
  {
    id: 'invoice-manufacturing',
    name: 'Manufacturing & Industrial Invoice',
    category: 'invoice',
    subcategory: 'manufacturing',
    description: 'Invoice template for manufacturing, industrial products, and B2B transactions',
    author: 'VSPEC Official',
    downloads: 4120,
    rating: 4.6,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Invoice', 'Manufacturing', 'Industrial', 'B2B'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# INDUSTRIAL INVOICE

---

## Supplier
**{{supplier_name}}**
Business Registration: {{credit_code}}
Address: {{supplier_address}}
Phone: {{supplier_phone}}
Fax: {{supplier_fax}}

---

## Purchaser
**{{purchaser_name}}**
Business Registration: {{purchaser_credit_code}}
Address: {{purchaser_address}}
Contact: {{purchaser_contact}}
Phone: {{purchaser_phone}}

---

## Invoice Information

| Invoice # | Contract # | Invoice Date | Payment Terms |
|-----------|------------|--------------|---------------|
| {{invoice_number}} | {{contract_number}} | {{invoice_date}} | {{payment_terms}} |

---

## Product Details

| Product Name | Model/Spec | Unit | Qty | Unit Price | Amount |
|--------------|------------|------|-----|------------|--------|
| {{product_1}} | {{spec_1}} | {{unit_1}} | {{qty_1}} | \${{price_1}} | \${{amount_1}} |
| {{product_2}} | {{spec_2}} | {{unit_2}} | {{qty_2}} | \${{price_2}} | \${{amount_2}} |
| {{product_3}} | {{spec_3}} | {{unit_3}} | {{qty_3}} | \${{price_3}} | \${{amount_3}} |

---

## Summary

| Item | Amount |
|------|--------|
| Product Subtotal | \${{subtotal}} |
| Packaging | \${{packaging_fee}} |
| Freight | \${{freight}} |
| Insurance | \${{insurance}} |
| VAT ({{vat_rate}}%) | \${{vat}} |
| **Total Amount** | **\${{total}}** |

---

## Delivery Information
**Delivery Location:** {{delivery_location}}
**Delivery Date:** {{delivery_date}}
**Shipping Method:** {{shipping_method}}

---

## Quality Assurance
- Products comply with standard {{standard_code}}
- Warranty Period: {{warranty_period}}
- Quality certificates provided with shipment

---

## Bank Details
**Bank:** {{bank_name}}
**Account Name:** {{account_name}}
**Account Number:** {{bank_account}}

---

Supplier Seal: _________________ Purchaser Seal: _________________
`,
  },
];

// ============ LEGAL TEMPLATES ============

const legalTemplates: Template[] = [
  {
    id: 'legal-nda',
    name: 'Non-Disclosure Agreement (NDA)',
    category: 'legal',
    subcategory: 'nda',
    description: 'Standard mutual NDA for protecting confidential business information',
    author: 'VSPEC Official',
    downloads: 12540,
    rating: 4.9,
    price: 0,
    isFree: true,
    isOfficial: true,
    isFeatured: true,
    tags: ['Legal', 'NDA', 'Confidential', 'Agreement'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# NON-DISCLOSURE AGREEMENT (NDA)

---

## Agreement Number: {{agreement_number}}

**Effective Date:** {{signing_date}}

---

## Parties

**Disclosing Party:**
Company: {{party_a_name}}
Address: {{party_a_address}}
Representative: {{party_a_representative}}

**Receiving Party:**
Company: {{party_b_name}}
Address: {{party_b_address}}
Representative: {{party_b_representative}}

---

## Article 1: Definitions

1.1 **"Confidential Information"** means all non-public information disclosed by either party, including but not limited to:
- Technical data, product designs, source code, algorithms
- Business plans, marketing strategies, customer lists
- Financial data, pricing information, contract terms
- Any other information marked as "Confidential" or reasonably understood to be confidential

---

## Article 2: Confidentiality Obligations

2.1 The Receiving Party agrees to:
- Maintain strict confidentiality of all Confidential Information
- Use Confidential Information only for the agreed purpose
- Not disclose Confidential Information to any third party
- Take reasonable measures to prevent unauthorized disclosure

2.2 Exceptions to confidentiality obligations:
- Information already in the public domain
- Information lawfully possessed prior to disclosure
- Information obtained legally from a third party without confidentiality obligations
- Information required to be disclosed by law or court order

---

## Article 3: Term

3.1 This Agreement becomes effective on the date of signing.
3.2 Confidentiality obligations remain in effect for {{confidentiality_period}} years.
3.3 Upon termination, the Receiving Party shall return or destroy all Confidential Information.

---

## Article 4: Breach

4.1 Either party breaching this Agreement shall be liable for all resulting damages.
4.2 The breaching party shall compensate the non-breaching party for direct losses and reasonable expenses.

---

## Article 5: Governing Law

This Agreement shall be governed by the laws of {{jurisdiction}}.

---

## Article 6: Dispute Resolution

Any disputes arising from this Agreement shall be resolved through friendly negotiation. If negotiation fails, the dispute shall be submitted to {{arbitration_institution}} for arbitration.

---

## Signatures

**Disclosing Party:**

Signature: ________________________
Name: {{party_a_signatory}}
Title: {{party_a_title}}
Date: {{party_a_date}}

---

**Receiving Party:**

Signature: ________________________
Name: {{party_b_signatory}}
Title: {{party_b_title}}
Date: {{party_b_date}}
`,
  },
  {
    id: 'legal-service-agreement',
    name: 'Service Agreement',
    category: 'legal',
    subcategory: 'service',
    description: 'Comprehensive service agreement template for business services',
    author: 'VSPEC Official',
    downloads: 9870,
    rating: 4.8,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Legal', 'Service', 'Agreement', 'Contract'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# SERVICE AGREEMENT

---

## Agreement Number: {{agreement_number}}
## Date: {{signing_date}}

---

## Parties

**Service Provider (Party A):**
Name: {{provider_name}}
Address: {{provider_address}}
Contact: {{provider_contact}}
Phone: {{provider_phone}}
Email: {{provider_email}}

**Client (Party B):**
Name: {{client_name}}
Address: {{client_address}}
Contact: {{client_contact}}
Phone: {{client_phone}}
Email: {{client_email}}

---

## Article 1: Scope of Services

1.1 Party A agrees to provide the following services to Party B:

{{service_description}}

1.2 Service Period: From {{start_date}} to {{end_date}}

1.3 Service Location: {{service_location}}

---

## Article 2: Fees

2.1 Total Service Fee: \${{total_fee}}

2.2 Payment Schedule:
- Deposit: {{deposit_percent}}% due within {{deposit_days}} days of signing
- Final Payment: {{final_percent}}% due within {{final_days}} days of service completion

2.3 Payment Account:
- Bank: {{bank_name}}
- Account Name: {{account_name}}
- Account Number: {{bank_account}}

---

## Article 3: Provider's Obligations

3.1 Provide services according to agreed standards and timeline
3.2 Assign qualified personnel to perform services
3.3 Maintain confidentiality of Client's information
3.4 Respond promptly to Client's reasonable requests

---

## Article 4: Client's Obligations

4.1 Pay service fees on time
4.2 Provide necessary conditions and cooperation for service delivery
4.3 Report any issues discovered during service delivery promptly
4.4 Maintain confidentiality of Provider's business information

---

## Article 5: Acceptance

5.1 Upon completion, Provider shall notify Client for acceptance
5.2 Client shall complete acceptance within {{acceptance_days}} business days
5.3 Acceptance Criteria: {{acceptance_criteria}}

---

## Article 6: Liability

6.1 Either party breaching this Agreement shall bear liability
6.2 Penalty: {{penalty_percent}}% of total contract value
6.3 Damages exceeding penalty amount shall be compensated

---

## Article 7: Amendment & Termination

7.1 This Agreement may be amended with written consent of both parties
7.2 Either party may terminate with {{notice_days}} days written notice
7.3 Upon termination, parties shall complete ongoing services and settle accounts

---

## Article 8: Dispute Resolution

This Agreement is governed by the laws of {{jurisdiction}}. Disputes shall be resolved through negotiation; failing that, either party may file suit in Provider's local court.

---

## Article 9: Miscellaneous

9.1 This Agreement is made in duplicate, one copy for each party
9.2 Attachments form an integral part of this Agreement

---

## Signatures

**Party A:**
Signature: ________________________
Date: ________________________

**Party B:**
Signature: ________________________
Date: ________________________
`,
  },
  {
    id: 'legal-employment-contract',
    name: 'Employment Contract',
    category: 'legal',
    subcategory: 'employment',
    description: 'Standard employment contract template compliant with labor laws',
    author: 'VSPEC Official',
    downloads: 7650,
    rating: 4.7,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Legal', 'Employment', 'HR', 'Contract'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# EMPLOYMENT CONTRACT

---

## Contract Number: {{contract_number}}

---

## Parties

**Employer (Company):**
Company Name: {{company_name}}
Legal Representative: {{legal_representative}}
Address: {{company_address}}
Phone: {{company_phone}}

**Employee:**
Name: {{employee_name}}
ID Number: {{id_number}}
Address: {{employee_address}}
Phone: {{employee_phone}}

---

## Article 1: Contract Term

1.1 Contract Type: ☐ Fixed Term ☐ Indefinite Term ☐ Project-based

1.2 Contract Period: From {{start_date}} to {{end_date}}

1.3 Probation Period: {{probation_period}} months (From {{probation_start}} to {{probation_end}})

---

## Article 2: Position & Duties

2.1 Job Title: {{job_title}}

2.2 Department: {{department}}

2.3 Job Description:
{{job_description}}

2.4 Work Location: {{work_location}}

---

## Article 3: Working Hours & Leave

3.1 Work Schedule: ☐ Standard Hours ☐ Flexible Hours ☐ Shift Work

3.2 Standard Hours: {{daily_hours}} hours/day, {{weekly_hours}} hours/week

3.3 Rest Days: {{rest_days}}

3.4 Statutory holidays observed per applicable law

3.5 Annual Leave: Per years of service as required by law

---

## Article 4: Compensation

4.1 Salary Type: ☐ Monthly ☐ Daily ☐ Piece Rate

4.2 Monthly Salary: \${{monthly_salary}}

4.3 Probation Salary: \${{probation_salary}}

4.4 Pay Date: {{pay_day}} of each month

4.5 Payment Method: ☐ Bank Transfer ☐ Cash

4.6 Overtime pay calculated per applicable law

---

## Article 5: Benefits

5.1 Employer provides statutory benefits including:
- Health Insurance
- Retirement Plan
- Unemployment Insurance
- Workers' Compensation
- Paid Leave

5.2 Additional Benefits: {{other_benefits}}

---

## Article 6: Workplace Safety

6.1 Employer provides safe working conditions per applicable regulations
6.2 Employer provides necessary protective equipment
6.3 Employee shall follow safety procedures

---

## Article 7: Rules & Policies

7.1 Employee shall comply with Company's lawful policies
7.2 Company shall inform Employee of applicable policies
7.3 Employee confirms receipt of Employee Handbook

---

## Article 8: Termination

8.1 Either party may propose amendments through mutual consent

8.2 Contract termination follows applicable labor laws

8.3 Severance pay provided as required by law

---

## Article 9: Confidentiality & Non-Compete

9.1 Employee maintains confidentiality of trade secrets

9.2 Non-Compete: ☐ Applicable ☐ Not Applicable
{{non_compete_terms}}

---

## Article 10: Dispute Resolution

Disputes arising from this Contract shall be resolved through negotiation; failing that, through labor arbitration.

---

## Article 11: Other Terms

{{other_terms}}

---

## Signatures

This Contract is made in duplicate, effective upon signing by both parties.

**Employer (Company Seal):**

Authorized Representative: ________________________

Date: ________________________

**Employee:**

Signature: ________________________

Date: ________________________
`,
  },
  {
    id: 'legal-privacy-policy',
    name: 'Privacy Policy',
    category: 'legal',
    subcategory: 'privacy',
    description: 'GDPR compliant privacy policy for apps and websites',
    author: 'VSPEC Official',
    downloads: 8540,
    rating: 4.8,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Legal', 'Privacy', 'GDPR', 'Policy'],
    isNew: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# PRIVACY POLICY

**Last Updated:** {{last_updated}}

---

## Introduction

Welcome to {{app_name}}. We are committed to protecting your privacy and personal information.

---

## 1. Information We Collect

### 1.1 Information You Provide
- Account information: username, email, phone number
- Profile data: name, avatar, bio
- Communications: messages sent through support channels

### 1.2 Automatically Collected Information
- Device info: model, OS, unique identifiers
- Log data: access time, IP address, browsing history
- Location: approximate location based on IP (with consent)

### 1.3 Third-Party Information
- Social login profile data
- Anonymous analytics from third-party services

---

## 2. How We Use Your Information

We use collected information to:
- Provide, maintain, and improve our services
- Process your requests and transactions
- Send service notifications and updates
- Personalize your experience
- Analyze service usage
- Prevent fraud and abuse
- Comply with legal obligations

---

## 3. Information Sharing

We do not sell your personal information. We may share information:

### 3.1 With Your Consent
Sharing with third parties only with your explicit consent.

### 3.2 Service Providers
With third parties who help operate our service (e.g., cloud storage, payment processing).

### 3.3 Legal Requirements
Per legal requirements, court orders, or government requests.

### 3.4 Business Transfers
In mergers, acquisitions, or asset sales, your information may transfer as a business asset.

---

## 4. Data Security

We protect your information through:
- SSL/TLS encryption
- Regular security audits
- Access controls
- Data backup and recovery

While we take reasonable measures, absolute security cannot be guaranteed.

---

## 5. Your Rights

You have the right to:
- **Access**: View your personal data we hold
- **Correction**: Correct inaccurate data
- **Deletion**: Request deletion of your data
- **Restriction**: Limit how we process your data
- **Portability**: Receive a copy of your data
- **Withdrawal**: Withdraw previously given consent

To exercise these rights, contact: {{contact_email}}

---

## 6. Cookies

We use cookies and similar technologies to:
- Maintain login sessions
- Remember preferences
- Analyze usage
- Provide personalized content

You can manage cookie preferences through browser settings.

---

## 7. Children's Privacy

Our services are not intended for users under {{min_age}}. If we discover we collected information from minors, we will delete it immediately.

---

## 8. Data Storage & Transfer

8.1 Your data is stored on servers in {{data_location}}.

8.2 Cross-border transfers comply with applicable data protection laws.

---

## 9. Policy Updates

We may update this policy periodically. Significant changes will be communicated through in-app notifications or email.

---

## 10. Contact Us

For questions or concerns, contact:

**Company:** {{company_name}}
**Email:** {{contact_email}}
**Address:** {{contact_address}}
**Phone:** {{contact_phone}}

---

*This Privacy Policy is governed by {{company_name}}.*
`,
  },
  {
    id: 'legal-terms-of-service',
    name: 'Terms of Service',
    category: 'legal',
    subcategory: 'terms',
    description: 'Comprehensive terms of service for web applications and SaaS products',
    author: 'VSPEC Official',
    downloads: 7620,
    rating: 4.7,
    price: 0,
    isFree: true,
    isOfficial: true,
    tags: ['Legal', 'Terms', 'ToS', 'SaaS'],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    content: `# TERMS OF SERVICE

**Effective Date:** {{effective_date}}

---

## Welcome to {{service_name}}

Please read these terms carefully. Using our service indicates acceptance of these Terms.

---

## 1. Service Description

1.1 {{service_name}} is provided by {{company_name}}.

1.2 Our services include:
{{service_features}}

1.3 We reserve the right to modify, suspend, or discontinue services at any time.

---

## 2. Account Registration

2.1 Account registration is required for certain features.

2.2 You must provide accurate information during registration.

2.3 You are responsible for maintaining account credentials and all account activity.

2.4 Report suspected unauthorized access immediately.

---

## 3. User Conduct

You agree not to:
- Violate any applicable laws
- Infringe others' intellectual property rights
- Upload malware or harmful code
- Interfere with or disrupt service operations
- Access others' accounts without authorization
- Post illegal, pornographic, violent, or discriminatory content
- Engage in fraudulent activities

---

## 4. Intellectual Property

4.1 Service content and intellectual property belong to {{company_name}} or its licensors.

4.2 You retain ownership of your uploaded content but grant us necessary licenses to operate the service.

4.3 Unauthorized copying, modification, or distribution of service content is prohibited.

---

## 5. Subscription & Payment

5.1 Some features require paid subscription.

5.2 Pricing and payment terms are displayed at purchase.

5.3 Subscriptions auto-renew unless cancelled before renewal date.

5.4 Refund Policy: {{refund_policy}}

---

## 6. Disclaimer

6.1 Services are provided "as is" without warranties of any kind.

6.2 We do not guarantee uninterrupted or error-free service.

6.3 Use of services is at your own risk.

---

## 7. Limitation of Liability

7.1 To the maximum extent permitted by law, we are not liable for indirect, incidental, special, or consequential damages.

7.2 Our total liability is limited to fees paid in the preceding 12 months.

---

## 8. Termination

8.1 You may terminate use through account settings.

8.2 We may suspend or terminate accounts for Terms violations.

8.3 Certain provisions (intellectual property, liability limits) survive termination.

---

## 9. Modifications

We may modify these Terms. Significant changes will be communicated in advance. Continued use indicates acceptance of new Terms.

---

## 10. Dispute Resolution

10.1 These Terms are governed by the laws of {{jurisdiction}}.

10.2 Disputes should first be resolved through negotiation.

10.3 Failing negotiation, disputes shall be submitted to {{jurisdiction}} courts.

---

## 11. Contact

For questions, contact:
- Email: {{support_email}}
- Address: {{company_address}}

---

*© {{year}} {{company_name}} All Rights Reserved*
`,
  },
];

// Combine all templates
const allOfficialTemplates: Template[] = [
  ...invoiceTemplates,
  ...legalTemplates,
];

// Create store
export const useTemplateStore = create<TemplateState>()(
  persist(
    (set, get) => ({
      templates: allOfficialTemplates,
      userTemplates: [],
      installedTemplateIds: new Set<string>(),
      recentlyUsed: [] as string[],

      getTemplateById: (id: string) => {
        const { templates, userTemplates } = get();
        return [...templates, ...userTemplates].find(t => t.id === id);
      },

      getTemplatesByCategory: (category: TemplateCategory) => {
        const { templates, userTemplates } = get();
        return [...templates, ...userTemplates].filter(t => t.category === category);
      },

      searchTemplates: (query: string) => {
        const { templates, userTemplates } = get();
        const lowerQuery = query.toLowerCase();
        return [...templates, ...userTemplates].filter(t =>
          t.name.toLowerCase().includes(lowerQuery) ||
          t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
        );
      },

      installTemplate: (id: string) => {
        set(state => ({
          installedTemplateIds: new Set([...state.installedTemplateIds, id])
        }));
      },

      uninstallTemplate: (id: string) => {
        set(state => {
          const newSet = new Set(state.installedTemplateIds);
          newSet.delete(id);
          return { installedTemplateIds: newSet };
        });
      },

      trackUsage: (id: string) => {
        set(state => ({
          recentlyUsed: [id, ...state.recentlyUsed.filter(i => i !== id)].slice(0, 10)
        }));
      },

      incrementDownloads: (id: string) => {
        set(state => ({
          templates: state.templates.map(t =>
            t.id === id ? { ...t, downloads: t.downloads + 1 } : t
          )
        }));
      },

      addUserTemplate: (template) => {
        const id = `user_template_${Date.now()}`;
        const newTemplate: Template = {
          ...template,
          id,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set(state => ({
          userTemplates: [...state.userTemplates, newTemplate]
        }));
        return id;
      },

      updateUserTemplate: (id: string, updates: Partial<Template>) => {
        set(state => ({
          userTemplates: state.userTemplates.map(t =>
            t.id === id ? { ...t, ...updates, updatedAt: Date.now() } : t
          )
        }));
      },

      deleteUserTemplate: (id: string) => {
        set(state => ({
          userTemplates: state.userTemplates.filter(t => t.id !== id)
        }));
      },
    }),
    {
      name: 'vspec-templates',
      partialize: (state) => ({
        userTemplates: state.userTemplates,
        installedTemplateIds: Array.from(state.installedTemplateIds),
        recentlyUsed: state.recentlyUsed,
      }),
      merge: (persistedState: unknown, currentState: TemplateState) => {
        const persisted = persistedState as {
          userTemplates?: Template[];
          installedTemplateIds?: string[];
          recentlyUsed?: string[];
        } | null;
        return {
          ...currentState,
          userTemplates: persisted?.userTemplates ?? [],
          installedTemplateIds: new Set(persisted?.installedTemplateIds ?? []),
          recentlyUsed: persisted?.recentlyUsed ?? [],
        };
      },
    }
  )
);
