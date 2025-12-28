/**
 * AI Workflow Builder - Inspired by Copy.ai's workflow automation
 * Create automated documentation workflows with AI assistance
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Zap, ChevronRight, Sparkles, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface WorkflowNode {
  id: string;
  type: 'trigger' | 'ai_action' | 'review' | 'publish';
  title: string;
  description: string;
  status: 'idle' | 'running' | 'completed' | 'error';
}

const WORKFLOW_TEMPLATES = [
  {
    id: 'api-docs',
    name: 'API Documentation Generator',
    description: 'Automatically generate API docs from OpenAPI specs',
    icon: '🔌',
    nodes: [
      { id: '1', type: 'trigger' as const, title: 'Upload OpenAPI Spec', description: 'Import your API specification', status: 'idle' as const },
      { id: '2', type: 'ai_action' as const, title: 'AI Analysis', description: 'Extract endpoints and schemas', status: 'idle' as const },
      { id: '3', type: 'ai_action' as const, title: 'Generate Docs', description: 'Create comprehensive documentation', status: 'idle' as const },
      { id: '4', type: 'review' as const, title: 'Quality Check', description: 'Review and approve content', status: 'idle' as const },
      { id: '5', type: 'publish' as const, title: 'Publish', description: 'Deploy to knowledge base', status: 'idle' as const },
    ],
  },
  {
    id: 'meeting-notes',
    name: 'Meeting Notes Processor',
    description: 'Convert meeting transcripts into structured docs',
    icon: '📝',
    nodes: [
      { id: '1', type: 'trigger' as const, title: 'Upload Transcript', description: 'Import meeting recording', status: 'idle' as const },
      { id: '2', type: 'ai_action' as const, title: 'Extract Key Points', description: 'Identify action items and decisions', status: 'idle' as const },
      { id: '3', type: 'ai_action' as const, title: 'Structure Content', description: 'Organize into sections', status: 'idle' as const },
      { id: '4', type: 'publish' as const, title: 'Distribute', description: 'Share with team', status: 'idle' as const },
    ],
  },
  {
    id: 'code-to-docs',
    name: 'Code Documentation',
    description: 'Generate docs from codebase analysis',
    icon: '💻',
    nodes: [
      { id: '1', type: 'trigger' as const, title: 'Connect Repository', description: 'Link GitHub/GitLab repo', status: 'idle' as const },
      { id: '2', type: 'ai_action' as const, title: 'Code Analysis', description: 'Parse functions and classes', status: 'idle' as const },
      { id: '3', type: 'ai_action' as const, title: 'Generate Examples', description: 'Create usage examples', status: 'idle' as const },
      { id: '4', type: 'review' as const, title: 'Technical Review', description: 'Validate accuracy', status: 'idle' as const },
      { id: '5', type: 'publish' as const, title: 'Publish', description: 'Update documentation', status: 'idle' as const },
    ],
  },
];

export default function AIWorkflowBuilder() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<typeof WORKFLOW_TEMPLATES[0] | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleWorkflowSelect = (workflow: typeof WORKFLOW_TEMPLATES[0]) => {
    setSelectedWorkflow(workflow);
    setIsExpanded(true);
  };

  const handleRunWorkflow = () => {
    if (!selectedWorkflow) return;
    
    // Simulate workflow execution
    const updatedNodes = [...selectedWorkflow.nodes];
    let currentIndex = 0;

    const runNextNode = () => {
      if (currentIndex < updatedNodes.length) {
        updatedNodes[currentIndex].status = 'running';
        setSelectedWorkflow({ ...selectedWorkflow, nodes: updatedNodes });

        setTimeout(() => {
          updatedNodes[currentIndex].status = 'completed';
          currentIndex++;
          setSelectedWorkflow({ ...selectedWorkflow, nodes: updatedNodes });
          runNextNode();
        }, 2000);
      }
    };

    runNextNode();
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
          background: 'linear-gradient(135deg, #F8F9FF 0%, #FFFFFF 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7C85ED 0%, #9BA3EF 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Zap size={20} color="white" />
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
              AI Workflow Builder
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                color: 'var(--text-secondary)',
                margin: 0,
              }}
            >
              Automate your documentation processes
            </p>
          </div>
        </div>
      </div>

      {/* Workflow Templates */}
      {!isExpanded && (
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {WORKFLOW_TEMPLATES.map((workflow) => (
              <motion.div
                key={workflow.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleWorkflowSelect(workflow)}
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg-base)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{workflow.icon}</div>
                <h4
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '16px',
                    color: 'var(--text-primary)',
                    marginBottom: '6px',
                  }}
                >
                  {workflow.name}
                </h4>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    marginBottom: '12px',
                  }}
                >
                  {workflow.description}
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-accent)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    fontWeight: 600,
                  }}
                >
                  Use Template <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Workflow Canvas */}
      <AnimatePresence>
        {isExpanded && selectedWorkflow && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ padding: '24px' }}
          >
            <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '18px',
                    color: 'var(--text-primary)',
                    marginBottom: '4px',
                  }}
                >
                  {selectedWorkflow.icon} {selectedWorkflow.name}
                </h4>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {selectedWorkflow.description}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setIsExpanded(false)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '100px',
                    border: '1px solid var(--color-border)',
                    background: 'white',
                    color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Back
                </button>
                <button
                  onClick={handleRunWorkflow}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '100px',
                    border: 'none',
                    background: 'var(--text-accent)',
                    color: 'white',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Sparkles size={16} />
                  Run Workflow
                </button>
              </div>
            </div>

            {/* Workflow Nodes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {selectedWorkflow.nodes.map((node, index) => (
                <div key={node.id}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{
                      padding: '20px',
                      borderRadius: '12px',
                      border: `2px solid ${
                        node.status === 'running'
                          ? '#7C85ED'
                          : node.status === 'completed'
                          ? '#10B981'
                          : node.status === 'error'
                          ? '#EF4444'
                          : 'var(--color-border)'
                      }`,
                      background: node.status === 'running' ? 'rgba(124, 133, 237, 0.05)' : 'white',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      position: 'relative',
                    }}
                  >
                    {/* Icon */}
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background:
                          node.type === 'trigger'
                            ? 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)'
                            : node.type === 'ai_action'
                            ? 'linear-gradient(135deg, #7C85ED 0%, #9BA3EF 100%)'
                            : node.type === 'review'
                            ? 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)'
                            : 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {node.type === 'trigger' && <Zap size={20} color="white" />}
                      {node.type === 'ai_action' && <Sparkles size={20} color="white" />}
                      {node.type === 'review' && <AlertCircle size={20} color="white" />}
                      {node.type === 'publish' && <FileText size={20} color="white" />}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      <h5
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 600,
                          fontSize: '16px',
                          color: 'var(--text-primary)',
                          marginBottom: '4px',
                        }}
                      >
                        {node.title}
                      </h5>
                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '14px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {node.description}
                      </p>
                    </div>

                    {/* Status Indicator */}
                    <div style={{ flexShrink: 0 }}>
                      {node.status === 'running' && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          style={{
                            width: '24px',
                            height: '24px',
                            border: '3px solid #7C85ED',
                            borderTopColor: 'transparent',
                            borderRadius: '50%',
                          }}
                        />
                      )}
                      {node.status === 'completed' && <CheckCircle2 size={24} color="#10B981" />}
                    </div>
                  </motion.div>

                  {/* Connector */}
                  {index < selectedWorkflow.nodes.length - 1 && (
                    <div
                      style={{
                        width: '2px',
                        height: '12px',
                        background: 'var(--color-border)',
                        margin: '0 auto',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
