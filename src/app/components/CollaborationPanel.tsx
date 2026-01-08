import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  Users, 
  Share2, 
  Check, 
  X, 
  MessageSquare,
  Clock,
  Eye,
  Edit3,
  CheckCircle,
  AlertCircle,
  Copy,
  Mail,
  UserPlus
} from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'editor' | 'reviewer' | 'viewer';
  avatar?: string;
  status: 'active' | 'pending';
  joinedAt: string;
}

interface ChangeRequest {
  id: string;
  author: Collaborator;
  title: string;
  description: string;
  changes: {
    line: number;
    original: string;
    proposed: string;
    reason: string;
  }[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  comments: {
    id: string;
    author: Collaborator;
    text: string;
    createdAt: string;
  }[];
}

const mockCollaborators: Collaborator[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@company.com',
    role: 'owner',
    status: 'active',
    joinedAt: '2025-01-01'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@company.com',
    role: 'editor',
    status: 'active',
    joinedAt: '2025-01-05'
  },
  {
    id: '3',
    name: 'Mike Davis',
    email: 'mike@company.com',
    role: 'reviewer',
    status: 'active',
    joinedAt: '2025-01-10'
  }
];

const mockChangeRequests: ChangeRequest[] = [
  {
    id: '1',
    author: mockCollaborators[2],
    title: 'Correct Technical Terminology',
    description: 'Suggest modifying technical terms to more professional expressions, improving document professionalism',
    changes: [
      {
        line: 12,
        original: 'Our system can achieve document management',
        proposed: 'This system provides enterprise-grade document management solutions',
        reason: 'Use more formal expression, avoid first person'
      },
      {
        line: 23,
        original: 'API is fast',
        proposed: 'API response time is under 100ms',
        reason: 'Use specific data instead of vague descriptions'
      }
    ],
    status: 'pending',
    createdAt: '2025-12-24 10:30',
    comments: [
      {
        id: 'c1',
        author: mockCollaborators[1],
        text: 'Great suggestion, especially the second change',
        createdAt: '2025-12-24 11:00'
      }
    ]
  },
  {
    id: '2',
    author: mockCollaborators[1],
    title: 'Add Security Details',
    description: 'Add detailed descriptions of data encryption and access control in security section',
    changes: [
      {
        line: 45,
        original: 'System supports permission management',
        proposed: 'System adopts RBAC permission model, supports fine-grained access control, all data transmission uses TLS 1.3 encryption',
        reason: 'Add technical details to improve credibility'
      }
    ],
    status: 'approved',
    createdAt: '2025-12-23 15:20',
    comments: []
  }
];

interface CollaborationPanelProps {
  documentId: string;
  currentUser: Collaborator;
  onClose: () => void;
}

export default function CollaborationPanel({ documentId, currentUser, onClose }: CollaborationPanelProps) {
  const [activeTab, setActiveTab] = useState<'team' | 'requests'>('team');
  const [collaborators, setCollaborators] = useState(mockCollaborators);
  const [changeRequests, setChangeRequests] = useState(mockChangeRequests);
  const [inviteEmail, setInviteEmail] = useState('');
  const [shareLink, setShareLink] = useState(`https://vspec.app/share/${documentId}`);
  const [showInvite, setShowInvite] = useState(false);

  const handleInvite = () => {
    if (!inviteEmail) return;
    // Simulate invite
    const newCollaborator: Collaborator = {
      id: Date.now().toString(),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: 'reviewer',
      status: 'pending',
      joinedAt: new Date().toISOString().split('T')[0]
    };
    setCollaborators([...collaborators, newCollaborator]);
    setInviteEmail('');
    setShowInvite(false);
  };

  const handleApproveRequest = (requestId: string) => {
    setChangeRequests(changeRequests.map(req => 
      req.id === requestId ? { ...req, status: 'approved' } : req
    ));
  };

  const handleRejectRequest = (requestId: string) => {
    setChangeRequests(changeRequests.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink);
  };

  const getRoleLabel = (role: string) => {
    const labels = {
      owner: 'Owner',
      editor: 'Editor',
      reviewer: 'Reviewer',
      viewer: 'Viewer'
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      owner: 'var(--color-primary)',
      editor: 'var(--color-secondary)',
      reviewer: '#9B7DD4',
      viewer: 'var(--color-text-muted)'
    };
    return colors[role as keyof typeof colors] || 'var(--color-text-muted)';
  };

  const getStatusBadge = (status: string) => {
    const config = {
      pending: { label: 'Pending', color: '#FFAA00', icon: Clock },
      approved: { label: 'Approved', color: '#10B981', icon: CheckCircle },
      rejected: { label: 'Rejected', color: '#EF4444', icon: AlertCircle }
    };
    const { label, color, icon: Icon } = config[status as keyof typeof config];
    return (
      <div className="flex items-center gap-1" style={{ color }}>
        <Icon className="w-4 h-4" />
        <span style={{ fontSize: 'var(--text-sm)', fontWeight: '600' }}>{label}</span>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{
      background: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)'
    }}>
      <div className="w-full max-w-4xl h-[90vh] flex flex-col" style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-lg)'
      }}>
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between" style={{
          borderColor: 'var(--color-border)'
        }}>
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
            <div>
              <h2 style={{
                fontSize: 'var(--text-xl)',
                fontWeight: '700'
              }}>
                Team Collaboration
              </h2>
              <p style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-secondary)'
              }}>
                Invite team members to improve document quality together
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b flex" style={{
          borderColor: 'var(--color-border)'
        }}>
          <button
            onClick={() => setActiveTab('team')}
            className="px-6 py-3 transition-colors relative"
            style={{
              color: activeTab === 'team' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: '600',
              fontSize: 'var(--font-functional-size)'
            }}
          >
            <Users className="w-4 h-4 inline-block mr-2" />
            Team Members ({collaborators.length})
            {activeTab === 'team' && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'var(--color-primary)'
              }} />
            )}
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className="px-6 py-3 transition-colors relative"
            style={{
              color: activeTab === 'requests' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: '600',
              fontSize: 'var(--font-functional-size)'
            }}
          >
            <MessageSquare className="w-4 h-4 inline-block mr-2" />
            Change Requests ({changeRequests.filter(r => r.status === 'pending').length})
            {activeTab === 'requests' && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'var(--color-primary)'
              }} />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'team' ? (
            <div className="space-y-4">
              {/* Share Link */}
              <div className="p-4" style={{
                background: 'var(--color-bg-subtle)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)'
              }}>
                <h3 style={{
                  fontSize: 'var(--font-functional-size)',
                  fontWeight: '600',
                  marginBottom: 'var(--spacing-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Share2 className="w-4 h-4" />
                  Share Link
                </h3>
                <div className="flex gap-2">
                  <Input
                    value={shareLink}
                    readOnly
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-sm)',
                      background: 'var(--color-surface)'
                    }}
                  />
                  <Button onClick={copyShareLink} style={{
                    background: 'var(--color-primary)',
                    borderColor: 'var(--color-primary)'
                  }}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-muted)',
                  marginTop: 'var(--spacing-sm)'
                }}>
                  Anyone with this link can view this document
                </p>
              </div>

              {/* Invite Member */}
              {!showInvite ? (
                <Button
                  className="w-full"
                  onClick={() => setShowInvite(true)}
                  style={{
                    background: 'var(--color-primary)',
                    borderColor: 'var(--color-primary)'
                  }}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Invite New Member
                </Button>
              ) : (
                <div className="p-4" style={{
                  background: 'rgba(255, 79, 0, 0.05)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-primary)'
                }}>
                  <h3 style={{
                    fontSize: 'var(--font-functional-size)',
                    fontWeight: '600',
                    marginBottom: 'var(--spacing-sm)'
                  }}>
                    Invite Team Member
                  </h3>
                  <div className="flex gap-2 mb-2">
                    <Input
                      placeholder="Enter email address"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      type="email"
                      style={{
                        background: 'var(--color-surface)'
                      }}
                    />
                    <Button onClick={handleInvite}>
                      <Mail className="w-4 h-4 mr-2" />
                      Send
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowInvite(false)}
                  >
                    Cancel
                  </Button>
                </div>
              )}

              {/* Collaborators List */}
              <div className="space-y-2">
                {collaborators.map((collab) => (
                  <div
                    key={collab.id}
                    className="p-4 flex items-center justify-between"
                    style={{
                      background: 'var(--color-surface)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'var(--color-primary)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 'var(--font-functional-size)',
                        fontWeight: '700'
                      }}>
                        {collab.name[0]}
                      </div>
                      <div>
                        <div style={{
                          fontSize: 'var(--font-functional-size)',
                          fontWeight: '600',
                          marginBottom: '2px'
                        }}>
                          {collab.name}
                          {collab.id === currentUser.id && (
                            <span style={{
                              marginLeft: '8px',
                              fontSize: 'var(--text-sm)',
                              color: 'var(--color-text-muted)'
                            }}>
                              (You)
                            </span>
                          )}
                        </div>
                        <div style={{
                          fontSize: 'var(--text-sm)',
                          color: 'var(--color-text-secondary)'
                        }}>
                          {collab.email}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        background: `${getRoleBadgeColor(collab.role)}20`,
                        color: getRoleBadgeColor(collab.role),
                        fontSize: 'var(--text-sm)',
                        fontWeight: '600'
                      }}>
                        {getRoleLabel(collab.role)}
                      </div>
                      {collab.status === 'pending' && (
                        <div style={{
                          padding: '4px 12px',
                          borderRadius: 'var(--radius-full)',
                          background: '#FFAA0020',
                          color: '#FFAA00',
                          fontSize: 'var(--text-sm)',
                          fontWeight: '600'
                        }}>
                          Pending
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {changeRequests.length === 0 ? (
                <div className="text-center py-12" style={{
                  color: 'var(--color-text-muted)'
                }}>
                  <MessageSquare className="w-12 h-12 mx-auto mb-3" />
                  <p>No change requests</p>
                </div>
              ) : (
                changeRequests.map((request) => (
                  <div
                    key={request.id}
                    className="p-4"
                    style={{
                      background: 'var(--color-surface)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    {/* Request Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          background: 'var(--color-primary)',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 'var(--text-sm)',
                          fontWeight: '700',
                          flexShrink: 0
                        }}>
                          {request.author.name[0]}
                        </div>
                        <div className="flex-1">
                          <h3 style={{
                            fontSize: 'var(--font-functional-size)',
                            fontWeight: '700',
                            marginBottom: '4px'
                          }}>
                            {request.title}
                          </h3>
                          <div className="flex items-center gap-2 mb-2" style={{
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-text-secondary)'
                          }}>
                            <span>{request.author.name}</span>
                            <span>•</span>
                            <span>{request.createdAt}</span>
                          </div>
                          <p style={{
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-text-secondary)',
                            lineHeight: '1.6'
                          }}>
                            {request.description}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>

                    {/* Changes */}
                    <div className="space-y-3 mb-3">
                      {request.changes?.filter(change => change).map((change, idx) => (
                        <div
                          key={idx}
                          className="p-3"
                          style={{
                            background: 'var(--color-bg-subtle)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)'
                          }}
                        >
                          <div style={{
                            fontSize: 'var(--text-xs)',
                            color: 'var(--color-text-muted)',
                            marginBottom: '8px'
                          }}>
                            Line {change.line}
                          </div>
                          
                          {/* Original */}
                          <div className="mb-2">
                            <div style={{
                              fontSize: 'var(--text-xs)',
                              color: '#EF4444',
                              marginBottom: '4px',
                              fontWeight: '600'
                            }}>
                              - Original
                            </div>
                            <div style={{
                              padding: 'var(--spacing-sm)',
                              background: '#EF444410',
                              border: '1px solid #EF444430',
                              borderRadius: 'var(--radius-sm)',
                              fontSize: 'var(--text-sm)',
                              fontFamily: 'var(--font-mono)',
                              color: 'var(--color-text-primary)'
                            }}>
                              {change.original}
                            </div>
                          </div>

                          {/* Proposed */}
                          <div className="mb-2">
                            <div style={{
                              fontSize: 'var(--text-xs)',
                              color: '#10B981',
                              marginBottom: '4px',
                              fontWeight: '600'
                            }}>
                              + Suggested Change
                            </div>
                            <div style={{
                              padding: 'var(--spacing-sm)',
                              background: '#10B98110',
                              border: '1px solid #10B98130',
                              borderRadius: 'var(--radius-sm)',
                              fontSize: 'var(--text-sm)',
                              fontFamily: 'var(--font-mono)',
                              color: 'var(--color-text-primary)'
                            }}>
                              {change.proposed}
                            </div>
                          </div>

                          {/* Reason */}
                          <div style={{
                            padding: 'var(--spacing-sm)',
                            background: 'rgba(255, 79, 0, 0.05)',
                            borderLeft: '3px solid var(--color-primary)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-text-secondary)'
                          }}>
                            💡 {change.reason}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Comments */}
                    {request.comments.length > 0 && (
                      <div className="mb-3 space-y-2">
                        {request.comments.map((comment) => (
                          <div
                            key={comment.id}
                            className="p-3 flex gap-2"
                            style={{
                              background: 'var(--color-bg-subtle)',
                              borderRadius: 'var(--radius-md)'
                            }}
                          >
                            <MessageSquare className="w-4 h-4 mt-1" style={{
                              color: 'var(--color-text-muted)',
                              flexShrink: 0
                            }} />
                            <div className="flex-1">
                              <div style={{
                                fontSize: 'var(--text-sm)',
                                fontWeight: '600',
                                marginBottom: '4px'
                              }}>
                                {comment.author.name}
                              </div>
                              <div style={{
                                fontSize: 'var(--text-sm)',
                                color: 'var(--color-text-secondary)',
                                marginBottom: '4px'
                              }}>
                                {comment.text}
                              </div>
                              <div style={{
                                fontSize: 'var(--text-xs)',
                                color: 'var(--color-text-muted)'
                              }}>
                                {comment.createdAt}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    {request.status === 'pending' && currentUser.role === 'owner' && (
                      <div className="flex gap-2">
                        <Button
                          className="flex-1"
                          onClick={() => handleApproveRequest(request.id)}
                          style={{
                            background: '#10B981',
                            borderColor: '#10B981'
                          }}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Approve Change
                        </Button>
                        <Button
                          className="flex-1"
                          variant="outline"
                          onClick={() => handleRejectRequest(request.id)}
                          style={{
                            borderColor: '#EF4444',
                            color: '#EF4444'
                          }}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}