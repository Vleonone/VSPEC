/**
 * Smart Collaboration Panel - Inspired by Copy.ai's team collaboration
 * Real-time collaboration with AI-powered suggestions
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, MessageCircle, AtSign, Clock, Sparkles, Send } from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'away' | 'offline';
  role: string;
  color: string;
}

interface Comment {
  id: string;
  author: Collaborator;
  text: string;
  timestamp: string;
  resolved: boolean;
  aiSuggestion?: string;
}

const MOCK_COLLABORATORS: Collaborator[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'SC',
    status: 'online',
    role: 'Technical Writer',
    color: '#7C85ED',
  },
  {
    id: '2',
    name: 'Mike Johnson',
    avatar: 'MJ',
    status: 'online',
    role: 'Product Manager',
    color: '#10B981',
  },
  {
    id: '3',
    name: 'Lisa Park',
    avatar: 'LP',
    status: 'away',
    role: 'Developer',
    color: '#F59E0B',
  },
  {
    id: '4',
    name: 'Alex Rivera',
    avatar: 'AR',
    status: 'offline',
    role: 'Designer',
    color: '#8B5CF6',
  },
];

const MOCK_COMMENTS: Comment[] = [
  {
    id: '1',
    author: MOCK_COLLABORATORS[0],
    text: 'Should we add more examples for the API authentication section?',
    timestamp: '10 min ago',
    resolved: false,
    aiSuggestion: 'Consider adding code examples for OAuth2, JWT, and API key authentication methods.',
  },
  {
    id: '2',
    author: MOCK_COLLABORATORS[1],
    text: 'Great work on the user flow diagram! Very clear.',
    timestamp: '25 min ago',
    resolved: true,
  },
  {
    id: '3',
    author: MOCK_COLLABORATORS[2],
    text: 'The error handling section needs technical review',
    timestamp: '1 hour ago',
    resolved: false,
    aiSuggestion: 'Add HTTP status codes reference table and common error scenarios with solutions.',
  },
];

export default function SmartCollaborationPanel() {
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [showAISuggestions, setShowAISuggestions] = useState(true);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: MOCK_COLLABORATORS[0],
      text: newComment,
      timestamp: 'Just now',
      resolved: false,
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  const handleResolveComment = (commentId: string) => {
    setComments(comments.map(c => 
      c.id === commentId ? { ...c, resolved: !c.resolved } : c
    ));
  };

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '20px',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '600px',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--color-border)',
          background: 'linear-gradient(135deg, #FFF8F0 0%, #FFFFFF 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Users size={20} color="white" />
            </div>
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '18px',
                  color: 'var(--text-primary)',
                  margin: 0,
                }}
              >
                Collaboration
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  margin: 0,
                }}
              >
                {comments.filter(c => !c.resolved).length} active discussions
              </p>
            </div>
          </div>

          {/* AI Toggle */}
          <button
            onClick={() => setShowAISuggestions(!showAISuggestions)}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: `1px solid ${showAISuggestions ? '#7C85ED' : 'var(--color-border)'}`,
              background: showAISuggestions ? 'rgba(124, 133, 237, 0.1)' : 'white',
              color: showAISuggestions ? '#7C85ED' : 'var(--text-secondary)',
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease',
            }}
          >
            <Sparkles size={14} />
            AI Suggestions
          </button>
        </div>

        {/* Active Collaborators */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              color: 'var(--text-secondary)',
              marginBottom: '8px',
            }}
          >
            Active Now
          </p>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {MOCK_COLLABORATORS.map((collaborator) => (
              <div
                key={collaborator.id}
                style={{
                  position: 'relative',
                  cursor: 'pointer',
                }}
                title={`${collaborator.name} - ${collaborator.role}`}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: collaborator.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'white',
                    border: '2px solid white',
                  }}
                >
                  {collaborator.avatar}
                </div>
                {collaborator.status === 'online' && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#10B981',
                      border: '2px solid white',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <AnimatePresence>
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid var(--color-border)',
                background: comment.resolved ? 'var(--color-bg-base)' : 'white',
                opacity: comment.resolved ? 0.6 : 1,
              }}
            >
              {/* Comment Header */}
              <div style={{ display: 'flex', alignItems: 'start', gap: '12px', marginBottom: '12px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: comment.author.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'white',
                    flexShrink: 0,
                  }}
                >
                  {comment.author.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {comment.author.name}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {comment.author.role}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={12} color="var(--text-secondary)" />
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {comment.timestamp}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleResolveComment(comment.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    background: comment.resolved ? '#10B981' : 'var(--color-border)',
                    color: comment.resolved ? 'white' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {comment.resolved ? '✓ Resolved' : 'Resolve'}
                </button>
              </div>

              {/* Comment Text */}
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  color: 'var(--text-primary)',
                  lineHeight: '1.6',
                  marginBottom: comment.aiSuggestion && showAISuggestions ? '12px' : 0,
                }}
              >
                {comment.text}
              </p>

              {/* AI Suggestion */}
              {comment.aiSuggestion && showAISuggestions && !comment.resolved && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    background: 'rgba(124, 133, 237, 0.05)',
                    border: '1px solid rgba(124, 133, 237, 0.2)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <Sparkles size={14} color="#7C85ED" />
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#7C85ED',
                      }}
                    >
                      AI Suggestion
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      color: 'var(--text-primary)',
                      lineHeight: '1.5',
                      margin: 0,
                    }}
                  >
                    {comment.aiSuggestion}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* New Comment Input */}
      <div
        style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--color-border)',
          background: 'var(--color-bg-base)',
        }}
      >
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: MOCK_COLLABORATORS[0].color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 600,
              color: 'white',
              flexShrink: 0,
            }}
          >
            {MOCK_COLLABORATORS[0].avatar}
          </div>
          <div style={{ flex: 1 }}>
            <textarea
              placeholder="Add a comment or mention someone with @..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAddComment();
                }
              }}
              style={{
                width: '100%',
                minHeight: '44px',
                maxHeight: '120px',
                padding: '12px',
                borderRadius: '10px',
                border: '1px solid var(--color-border)',
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                color: 'var(--text-primary)',
                resize: 'vertical',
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
          <button
            onClick={handleAddComment}
            disabled={!newComment.trim()}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              border: 'none',
              background: newComment.trim() ? 'var(--text-accent)' : 'var(--color-border)',
              color: 'white',
              cursor: newComment.trim() ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
              opacity: newComment.trim() ? 1 : 0.5,
              flexShrink: 0,
            }}
          >
            <Send size={18} />
          </button>
        </div>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            marginTop: '8px',
            marginLeft: '44px',
          }}
        >
          Press Enter to send, Shift+Enter for new line. Use @ to mention teammates.
        </p>
      </div>
    </div>
  );
}
