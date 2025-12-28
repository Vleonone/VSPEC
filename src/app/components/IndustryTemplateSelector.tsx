import { useState } from 'react';
import { Button } from './ui/button';
import { 
  FileText, 
  Code, 
  Scale, 
  Briefcase, 
  BookOpen,
  Zap,
  Check
} from 'lucide-react';

interface Template {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  structure: {
    title: string;
    children?: string[];
  }[];
}

const industryTemplates: Template[] = [
  {
    id: 'tech-doc',
    name: 'Technical Docs',
    icon: <Code className="w-6 h-6" />,
    description: 'API documentation, SDK guides, technical specs',
    structure: [
      { title: 'Quick Start', children: ['Introduction', 'Installation', 'Getting Started'] },
      { title: 'API Reference', children: ['Endpoints', 'Parameters', 'Responses'] },
      { title: 'Best Practices', children: ['Use Cases', 'Code Examples', 'FAQ'] }
    ]
  },
  {
    id: 'product-manual',
    name: 'Product Manual',
    icon: <BookOpen className="w-6 h-6" />,
    description: 'User guides, feature docs, operation manuals',
    structure: [
      { title: 'Product Overview', children: ['Introduction', 'Core Features', 'Use Cases'] },
      { title: 'Feature Guide', children: ['Feature List', 'Step-by-Step', 'Important Notes'] },
      { title: 'Appendix', children: ['Glossary', 'FAQ', 'Contact Us'] }
    ]
  },
  {
    id: 'legal-doc',
    name: 'Legal Documents',
    icon: <Scale className="w-6 h-6" />,
    description: 'Contracts, privacy policies, terms of service',
    structure: [
      { title: 'Preamble', children: ['Scope', 'Definitions', 'Effective Date'] },
      { title: 'Rights & Obligations', children: ['Party A Rights', 'Party B Rights', 'Mutual Obligations'] },
      { title: 'Supplementary', children: ['Dispute Resolution', 'Amendments', 'Contact Info'] }
    ]
  },
  {
    id: 'business-proposal',
    name: 'Business Proposal',
    icon: <Briefcase className="w-6 h-6" />,
    description: 'Project proposals, business plans, solution designs',
    structure: [
      { title: 'Project Overview', children: ['Background', 'Objectives', 'Expected Outcomes'] },
      { title: 'Solution Design', children: ['Technical Approach', 'Implementation Plan', 'Budget'] },
      { title: 'Risk Assessment', children: ['Risk Identification', 'Mitigation Strategies', 'Safeguards'] }
    ]
  },
  {
    id: 'knowledge-base',
    name: 'Knowledge Base',
    icon: <FileText className="w-6 h-6" />,
    description: 'Internal wiki, team docs, training materials',
    structure: [
      { title: 'Fundamentals', children: ['Concepts', 'Basic Principles', 'Core Ideas'] },
      { title: 'Operation Guide', children: ['Standard Procedures', 'Best Practices', 'Important Notes'] },
      { title: 'Advanced Topics', children: ['Pro Tips', 'Case Studies', 'Lessons Learned'] }
    ]
  }
];

interface IndustryTemplateSelectorProps {
  onSelect: (template: Template) => void;
  onCancel: () => void;
}

export default function IndustryTemplateSelector({ onSelect, onCancel }: IndustryTemplateSelectorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = () => {
    const template = industryTemplates.find(t => t.id === selectedId);
    if (template) {
      onSelect(template);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(8px)'
    }}>
      <div className="w-full max-w-5xl" style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--color-border)',
        maxHeight: '90vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <div className="p-6 border-b" style={{
          borderColor: 'var(--color-border)'
        }}>
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
            <h2 style={{
              fontSize: '24px',
              fontWeight: '700'
            }}>
              AI Smart Templates
            </h2>
          </div>
          <p style={{
            fontSize: 'var(--font-structural-size)',
            color: 'var(--color-text-secondary)'
          }}>
            Select an industry template, AI auto-generates standard document structure
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {industryTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedId(template.id)}
                className="text-left transition-all"
                style={{
                  background: selectedId === template.id ? 'rgba(255, 79, 0, 0.1)' : 'var(--color-bg-subtle)',
                  border: `2px solid ${selectedId === template.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--spacing-lg)',
                  position: 'relative'
                }}
              >
                {selectedId === template.id && (
                  <div className="absolute top-3 right-3" style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Check className="w-4 h-4" style={{ color: 'var(--color-bg-base)' }} />
                  </div>
                )}

                <div className="mb-3" style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: selectedId === template.id ? 'var(--color-primary)' : 'var(--color-text-secondary)'
                }}>
                  {template.icon}
                </div>

                <h3 style={{
                  fontSize: 'var(--font-functional-size)',
                  fontWeight: '700',
                  marginBottom: 'var(--spacing-xs)',
                  color: selectedId === template.id ? 'var(--color-primary)' : 'var(--color-text-primary)'
                }}>
                  {template.name}
                </h3>

                <p style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--spacing-md)'
                }}>
                  {template.description}
                </p>

                <div className="space-y-2">
                  {template.structure.slice(0, 3).map((section, idx) => (
                    <div key={idx} style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)',
                      paddingLeft: 'var(--spacing-sm)',
                      borderLeft: '2px solid var(--color-border)'
                    }}>
                      {section.title}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>

          {/* Structure Preview */}
          {selectedId && (
            <div className="mt-6 p-4" style={{
              background: 'rgba(255, 79, 0, 0.05)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-primary)'
            }}>
              <h4 style={{
                fontSize: 'var(--font-functional-size)',
                fontWeight: '600',
                marginBottom: 'var(--spacing-md)',
                color: 'var(--color-primary)'
              }}>
                Document Structure Preview
              </h4>
              <div className="space-y-3">
                {industryTemplates.find(t => t.id === selectedId)?.structure.map((section, idx) => (
                  <div key={idx}>
                    <div style={{
                      fontSize: 'var(--font-functional-size)',
                      fontWeight: '600',
                      marginBottom: 'var(--spacing-xs)'
                    }}>
                      {idx + 1}. {section.title}
                    </div>
                    {section.children && (
                      <div className="ml-4 space-y-1">
                        {section.children.map((child, childIdx) => (
                          <div key={childIdx} style={{
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-text-secondary)'
                          }}>
                            {idx + 1}.{childIdx + 1} {child}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t flex items-center justify-between" style={{
          borderColor: 'var(--color-border)'
        }}>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleSelect}
            disabled={!selectedId}
            style={{
              background: selectedId ? 'var(--color-primary)' : 'var(--color-border)',
              borderColor: selectedId ? 'var(--color-primary)' : 'var(--color-border)',
              opacity: selectedId ? 1 : 0.5
            }}
          >
            <Zap className="w-4 h-4 mr-2" />
            Generate Structure
          </Button>
        </div>
      </div>
    </div>
  );
}
