import { useState, useRef, useEffect } from 'react';
import { X, ChevronDown, AlertCircle, Sparkles, Send, CheckCircle, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useSubscription } from '../hooks/useSubscription';

interface AIIssue {
  id: string;
  severity: 'error' | 'warning' | 'suggestion';
  category: 'grammar' | 'logic' | 'structure' | 'terminology';
  line: number;
  column: number;
  originalText: string;
  issue: string;
  evidence: string;
  suggestion: string;
  autoFixable: boolean;
}

interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface MobileAIDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: 'proofreading' | 'assistant';
  onTabChange: (tab: 'proofreading' | 'assistant') => void;
  issues: AIIssue[];
  errorCount: number;
  warningCount: number;
  chatMessages: AIChatMessage[];
  chatInput: string;
  onChatInputChange: (value: string) => void;
  onSendMessage: () => void;
  isAIResponding: boolean;
  onApplyFix: (issue: AIIssue) => void;
  onIgnoreIssue: (issueId: string) => void;
}

export function MobileAIDrawer({
  isOpen,
  onClose,
  activeTab,
  onTabChange,
  issues,
  errorCount,
  warningCount,
  chatMessages,
  chatInput,
  onChatInputChange,
  onSendMessage,
  isAIResponding,
  onApplyFix,
  onIgnoreIssue
}: MobileAIDrawerProps) {
  const [dragStartY, setDragStartY] = useState(0);
  const [currentY, setCurrentY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Subscription state for Tier display
  const { isDemo, isPro, getRemainingCount } = useSubscription();
  const remainingAICount = getRemainingCount();

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStartY(e.touches[0].clientY);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaY = e.touches[0].clientY - dragStartY;
    if (deltaY > 0) {
      setCurrentY(deltaY);
    }
  };

  const handleTouchEnd = () => {
    if (currentY > 150) {
      onClose();
    }
    setCurrentY(0);
    setIsDragging(false);
    setDragStartY(0);
  };

  const getSeverityColor = (severity: 'error' | 'warning' | 'suggestion') => {
    switch (severity) {
      case 'error': return '#DC2626';
      case 'warning': return '#D97706';
      case 'suggestion': return '#7C85ED';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 xl:hidden"
        onClick={onClose}
        style={{
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed bottom-0 left-0 right-0 z-50 xl:hidden flex flex-col"
        style={{
          background: 'var(--color-surface)',
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px',
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.15)',
          height: '75vh',
          transform: `translateY(${currentY}px)`,
          transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Drag handle */}
        <div className="flex flex-col items-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
          <div 
            className="w-12 h-1 rounded-full"
            style={{ background: 'var(--color-border)' }}
          />
        </div>

        {/* Tier Badge Header */}
        <div
          className="flex items-center justify-between px-4 py-2 border-b"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: 'var(--font-functional-size)', fontWeight: '600' }}>AI Assistant</span>
          </div>
          <div className="flex items-center gap-2">
            {isDemo && (
              <span className="px-2 py-0.5 text-xs font-medium rounded-full" style={{
                background: 'rgba(156, 163, 175, 0.2)',
                color: 'var(--color-text-secondary)'
              }}>
                DEMO
              </span>
            )}
            {isPro && (
              <span className="px-2 py-0.5 text-xs font-medium rounded-full" style={{
                background: 'rgba(124, 133, 237, 0.15)',
                color: 'var(--color-primary)'
              }}>
                PRO
              </span>
            )}
            {!isPro && remainingAICount !== Infinity && (
              <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {remainingAICount} left
              </span>
            )}
          </div>
        </div>

        {/* Header with tabs */}
        <div
          className="flex items-center justify-between px-4 pb-3 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="flex-1 flex">
            <button
              onClick={() => onTabChange('proofreading')}
              className="flex-1 py-2 px-3 transition-all text-center"
              style={{
                borderBottom: activeTab === 'proofreading' ? `3px solid var(--color-primary)` : '3px solid transparent',
                color: activeTab === 'proofreading' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                fontSize: 'var(--font-functional-size)',
                fontWeight: activeTab === 'proofreading' ? '600' : '400'
              }}
            >
              <div className="flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span className="hidden sm:inline">AI Proofreading</span>
                <span className="sm:hidden">Proofreading</span>
              </div>
            </button>
            <button
              onClick={() => onTabChange('assistant')}
              className="flex-1 py-2 px-3 transition-all text-center"
              style={{
                borderBottom: activeTab === 'assistant' ? `3px solid var(--color-primary)` : '3px solid transparent',
                color: activeTab === 'assistant' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                fontSize: 'var(--font-functional-size)',
                fontWeight: activeTab === 'assistant' ? '600' : '400'
              }}
            >
              <div className="flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Vspec Assistant</span>
                <span className="sm:hidden">Assistant</span>
              </div>
            </button>
          </div>
          <button
            onClick={onClose}
            className="ml-2 p-2 rounded-lg hover:bg-opacity-80 transition-colors"
            style={{ background: 'var(--color-bg-subtle)' }}
          >
            <X className="w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'proofreading' ? (
            <div className="p-4">
              {/* Summary statistics */}
              <div className="mb-4 p-4" style={{
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)'
              }}>
                <h3 style={{
                  fontSize: 'var(--font-functional-size)',
                  fontWeight: '600',
                  marginBottom: 'var(--spacing-md)'
                }}>
                  AI analysis summary
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-3" style={{
                    background: '#FEE2E2',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid #FECACA'
                  }}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#DC2626',
                      lineHeight: '1'
                    }}>
                      {errorCount}
                    </div>
                    <div style={{
                      fontSize: 'var(--text-xs)',
                      color: '#991B1B',
                      marginTop: '4px',
                      fontWeight: '500'
                    }}>
                      Errors
                    </div>
                  </div>

                  <div className="text-center p-3" style={{
                    background: '#FEF3C7',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid #FDE68A'
                  }}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#D97706',
                      lineHeight: '1'
                    }}>
                      {warningCount}
                    </div>
                    <div style={{
                      fontSize: 'var(--text-xs)',
                      color: '#92400E',
                      marginTop: '4px',
                      fontWeight: '500'
                    }}>
                      Warnings
                    </div>
                  </div>

                  <div className="text-center p-3" style={{
                    background: '#E0E7FF',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid #C7D2FE'
                  }}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#7C85ED',
                      lineHeight: '1'
                    }}>
                      {issues.filter(i => i.severity === 'suggestion').length}
                    </div>
                    <div style={{
                      fontSize: 'var(--text-xs)',
                      color: '#4F46E5',
                      marginTop: '4px',
                      fontWeight: '500'
                    }}>
                      Suggestions
                    </div>
                  </div>
                </div>
              </div>

              {/* Issue list */}
              <h4 style={{
                fontSize: 'var(--font-functional-size)',
                fontWeight: '600',
                marginBottom: 'var(--spacing-md)'
              }}>
                Detected issues
              </h4>

              <div className="space-y-3">
                {issues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-4 relative"
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: `2px solid rgba(124, 133, 237, 0.3)`,
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden'
                    }}
                  >
                    {/* Left severity indicator bar */}
                    <div 
                      className="absolute left-0 top-0 bottom-0"
                      style={{
                        width: '4px',
                        background: getSeverityColor(issue.severity),
                        borderTopLeftRadius: 'var(--radius-lg)',
                        borderBottomLeftRadius: 'var(--radius-lg)'
                      }}
                    />
                    
                    {/* Issue content */}
                    <div className="ml-2">
                      <p style={{
                        fontSize: 'var(--font-functional-size)',
                        fontWeight: '600',
                        marginBottom: 'var(--spacing-xs)',
                        color: getSeverityColor(issue.severity)
                      }}>
                        {issue.issue}
                      </p>

                      {/* Original text */}
                      <div className="mb-2">
                        <div style={{
                          fontSize: 'var(--text-xs)',
                          color: 'var(--color-text-muted)',
                          marginBottom: '4px'
                        }}>
                          Original:
                        </div>
                        <div style={{
                          fontSize: 'var(--text-sm)',
                          padding: 'var(--spacing-sm)',
                          background: 'var(--color-bg-subtle)',
                          borderRadius: 'var(--radius-md)',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-text-secondary)'
                        }}>
                          {issue.originalText}
                        </div>
                      </div>

                      {/* Suggested fix */}
                      <div className="mb-3">
                        <div style={{
                          fontSize: 'var(--text-xs)',
                          color: 'var(--color-text-muted)',
                          marginBottom: '4px'
                        }}>
                          Suggested fix:
                        </div>
                        <div style={{
                          fontSize: 'var(--text-sm)',
                          padding: 'var(--spacing-sm)',
                          background: 'rgba(124, 133, 237, 0.05)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid rgba(124, 133, 237, 0.2)',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-primary)'
                        }}>
                          {issue.suggestion}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => onApplyFix(issue)}
                          className="flex-1"
                          style={{
                            background: 'var(--color-primary)',
                            borderColor: 'var(--color-primary)'
                          }}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Apply Fix
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onIgnoreIssue(issue.id)}
                          className="flex-1"
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Ignore
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                {issues.length === 0 && (
                  <div className="text-center py-8" style={{ color: 'var(--color-text-muted)' }}>
                    <CheckCircle className="w-12 h-12 mx-auto mb-2" style={{ color: 'var(--color-success)' }} />
                    <p>No issues detected. Your document looks great!</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* AI Assistant Chat */
            <div className="flex flex-col h-full">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className="max-w-[85%]"
                      style={{
                        background: message.role === 'user' ? 'var(--color-primary)' : 'var(--color-surface)',
                        color: message.role === 'user' ? 'var(--color-bg-base)' : 'var(--color-text-primary)',
                        padding: 'var(--spacing-md)',
                        borderRadius: 'var(--radius-lg)',
                        border: message.role === 'user' ? 'none' : '1px solid var(--color-border)',
                        fontSize: 'var(--font-functional-size)',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <p style={{ whiteSpace: 'pre-wrap' }}>{message.content}</p>
                    </div>
                  </div>
                ))}

                {isAIResponding && (
                  <div className="flex justify-start">
                    <div
                      className="max-w-[85%]"
                      style={{
                        background: 'var(--color-surface)',
                        padding: 'var(--spacing-md)',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--color-primary)', animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--color-primary)', animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--color-primary)', animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Input area */}
              <div className="border-t p-4" style={{
                borderColor: 'var(--color-border)',
                background: 'var(--color-surface)'
              }}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => onChatInputChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        onSendMessage();
                      }
                    }}
                    placeholder="Ask AI assistant..."
                    className="flex-1 px-4 py-2 rounded-lg outline-none"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      border: '1px solid var(--color-border)',
                      fontSize: 'var(--font-functional-size)',
                      color: 'var(--color-text-primary)'
                    }}
                  />
                  <Button
                    size="sm"
                    onClick={onSendMessage}
                    disabled={!chatInput.trim() || isAIResponding}
                    style={{
                      background: 'var(--color-primary)',
                      borderColor: 'var(--color-primary)'
                    }}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
