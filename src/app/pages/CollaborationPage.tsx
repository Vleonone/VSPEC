import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Users, 
  Share2, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  Clock,
  Eye,
  Edit,
  Send,
  AlertCircle,
  FileText,
  ChevronRight,
  UserPlus,
  Shield,
  GitBranch,
  CheckCheck,
  Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import VspecLogo from '../components/VspecLogo';
import { SectionEmptyStateIllustrated } from '../components/EmptyStateWithIllustration';

// Collaboration role definitions
type Role = 'owner' | 'editor' | 'reviewer' | 'viewer';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: Role;
  status: 'active' | 'pending';
  joinedAt: string;
}

interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  line: number;
  timestamp: string;
  resolved: boolean;
}

interface ChangeRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  title: string;
  description: string;
  changes: {
    line: number;
    original: string;
    proposed: string;
  }[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

// Mock data
const mockMembers: TeamMember[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@company.com',
    role: 'owner',
    status: 'active',
    joinedAt: '2025-01-15'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@company.com',
    role: 'editor',
    status: 'active',
    joinedAt: '2025-02-01'
  },
  {
    id: '3',
    name: 'Mike Davis',
    email: 'mike@company.com',
    role: 'reviewer',
    status: 'active',
    joinedAt: '2025-02-10'
  },
  {
    id: '4',
    name: 'Emily Wilson',
    email: 'emily@company.com',
    role: 'viewer',
    status: 'pending',
    joinedAt: '2025-03-01'
  }
];

const mockComments: Comment[] = [
  {
    id: 'c1',
    userId: '3',
    userName: 'Mike Davis',
    content: 'This description is not clear enough, suggest adding specific operational steps',
    line: 15,
    timestamp: '2025-03-15 10:30',
    resolved: false
  },
  {
    id: 'c2',
    userId: '2',
    userName: 'Sarah Johnson',
    content: 'The term "API" needs a full explanation when it first appears',
    line: 23,
    timestamp: '2025-03-15 11:45',
    resolved: true
  }
];

const mockChangeRequests: ChangeRequest[] = [
  {
    id: 'cr1',
    requesterId: '2',
    requesterName: 'Sarah Johnson',
    title: 'Fix Technical Terminology Spelling Errors',
    description: 'Found spelling errors in API terms on lines 12 and 34',
    changes: [
      {
        line: 12,
        original: 'Application Programing Interface',
        proposed: 'Application Programming Interface'
      },
      {
        line: 34,
        original: 'RESTful API endpont',
        proposed: 'RESTful API endpoint'
      }
    ],
    status: 'pending',
    createdAt: '2025-03-15 14:20'
  },
  {
    id: 'cr2',
    requesterId: '3',
    requesterName: 'Mike Davis',
    title: 'Optimize Security Section Description',
    description: 'Current security measures description is too simple, suggest adding specific implementation details',
    changes: [
      {
        line: 45,
        original: 'We use encryption for data security.',
        proposed: 'We implement AES-256 encryption for data at rest and TLS 1.3 for data in transit, ensuring comprehensive data security across all layers.'
      }
    ],
    status: 'approved',
    createdAt: '2025-03-14 09:15',
    reviewedAt: '2025-03-14 16:30',
    reviewedBy: 'John Smith'
  }
];

const roleConfig = {
  owner: {
    label: 'Owner',
    color: 'var(--text-primary)',
    bgColor: '#F5F5F5',
    permissions: ['Read', 'Edit', 'Review', 'Delete', 'Manage']
  },
  editor: {
    label: 'Editor',
    color: '#7C85ED',
    bgColor: 'rgba(124, 133, 237, 0.1)',
    permissions: ['Read', 'Edit', 'Comment']
  },
  reviewer: {
    label: 'Reviewer',
    color: 'var(--text-muted)',
    bgColor: '#F5F5F5',
    permissions: ['Read', 'Comment', 'Review']
  },
  viewer: {
    label: 'Viewer',
    color: '#9CA3AF',
    bgColor: '#F9FAFB',
    permissions: ['Read']
  }
};

export default function CollaborationPage() {
  const [activeTab, setActiveTab] = useState<'members' | 'comments' | 'requests'>('members');
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(mockMembers);
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [changeRequests, setChangeRequests] = useState<ChangeRequest[]>(mockChangeRequests);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<Role>('viewer');

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleInviteMember = () => {
    if (!isValidEmail(newMemberEmail)) {
      alert('Please enter a valid email address');
      return;
    }
    
    const newMember: TeamMember = {
      id: `${teamMembers.length + 1}`,
      name: newMemberEmail.split('@')[0],
      email: newMemberEmail,
      role: newMemberRole,
      status: 'pending',
      joinedAt: new Date().toISOString().split('T')[0]
    };
    setTeamMembers([...teamMembers, newMember]);
    setShowInviteModal(false);
    setNewMemberEmail('');
  };

  const handleRemoveMember = (memberId: string) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      setTeamMembers(teamMembers.filter(m => m.id !== memberId));
    }
  };

  const handleApproveRequest = (requestId: string) => {
    setChangeRequests(changeRequests.map(req =>
      req.id === requestId
        ? { 
            ...req, 
            status: 'approved',
            reviewedAt: new Date().toISOString(),
            reviewedBy: 'John Smith'
          }
        : req
    ));
  };

  const handleRejectRequest = (requestId: string) => {
    setChangeRequests(changeRequests.map(req =>
      req.id === requestId
        ? { 
            ...req, 
            status: 'rejected',
            reviewedAt: new Date().toISOString(),
            reviewedBy: 'John Smith'
          }
        : req
    ));
  };

  const handleResolveComment = (commentId: string) => {
    setComments(comments.map(comment =>
      comment.id === commentId
        ? { ...comment, resolved: true }
        : comment
    ));
  };

  const pendingRequests = changeRequests.filter(r => r.status === 'pending');
  const unresolvedComments = comments.filter(c => !c.resolved);

  return (
    <div className="min-h-screen flex flex-col" style={{
      background: '#FAFAFA',
      color: 'var(--color-text-primary)',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Header */}
      <header className="h-16 border-b flex items-center justify-between px-6" style={{
        borderColor: '#E5E5E5',
        background: '#FFFFFF'
      }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 group">
            <div className="transition-transform group-hover:scale-110 duration-300">
              <VspecLogo size={48} variant="accent" />
            </div>
            <span style={{
              fontSize: '22px',
              fontWeight: 700,
              color: '#7C85ED',
              letterSpacing: '-0.02em',
              fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
              pointerEvents: 'none'
            }}>VSPEC</span>
          </div>
          <ChevronRight className="w-4 h-4" style={{ color: '#9CA3AF' }} />
          <span style={{ color: 'var(--text-muted)' }}>Team Collaboration</span>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/workspace">
            <Button variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              Back to Workspace
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Left Sidebar - Document info */}
        <aside className="w-80 border-r overflow-y-auto p-6" style={{
          borderColor: '#E5E5E5',
          background: '#F5F5F5'
        }}>
          <div className="mb-6">
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              marginBottom: '8px'
            }}>
              Enterprise Technical Documentation
            </h2>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              marginBottom: '24px'
            }}>
              Product Requirements Document v2.3
            </p>

            {/* Statistics cards */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3" style={{
                background: '#FFFFFF',
                borderRadius: '12px',
                border: '1px solid #E5E5E5'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#7C85ED'
                }}>
                  {teamMembers.length}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#9CA3AF'
                }}>
                  Members
                </div>
              </div>

              <div className="p-3" style={{
                background: '#FFFFFF',
                borderRadius: '12px',
                border: '1px solid #E5E5E5'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: 'var(--text-muted)'
                }}>
                  {pendingRequests.length}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#9CA3AF'
                }}>
                  Pending
                </div>
              </div>

              <div className="p-3" style={{
                background: '#FFFFFF',
                borderRadius: '12px',
                border: '1px solid #E5E5E5'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: 'var(--text-muted)'
                }}>
                  {unresolvedComments.length}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#9CA3AF'
                }}>
                  Unresolved
                </div>
              </div>

              <div className="p-3" style={{
                background: '#FFFFFF',
                borderRadius: '12px',
                border: '1px solid #E5E5E5'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: 'var(--text-muted)'
                }}>
                  12
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#9CA3AF'
                }}>
                  Versions
                </div>
              </div>
            </div>

            {/* Collaboration workflow */}
            <div className="p-4" style={{
              background: 'rgba(124, 133, 237, 0.08)',
              borderRadius: '16px',
              border: '1px solid rgba(124, 133, 237, 0.2)'
            }}>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#7C85ED'
              }}>
                Collaboration Workflow
              </h4>
              <div className="space-y-2">
                {[
                  { step: 1, text: 'Share document with team' },
                  { step: 2, text: 'Members add comments' },
                  { step: 3, text: 'Editors request changes' },
                  { step: 4, text: 'Owner reviews & approves' },
                  { step: 5, text: 'Publish new version' }
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-2" style={{
                    fontSize: '13px',
                    color: 'var(--text-muted)'
                  }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#7C85ED',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '700',
                      flexShrink: 0
                    }}>
                      {item.step}
                    </div>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Tabs */}
          <div className="border-b" style={{ borderColor: '#E5E5E5' }}>
            <div className="flex gap-1 px-6 pt-6">
              {[
                { id: 'members' as const, label: 'Team Members', icon: Users, count: teamMembers.length },
                { id: 'comments' as const, label: 'Comments', icon: MessageSquare, count: comments.length },
                { id: 'requests' as const, label: 'Change Requests', icon: GitBranch, count: pendingRequests.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-4 py-3 transition-colors"
                  style={{
                    borderBottom: `2px solid ${activeTab === tab.id ? '#7C85ED' : 'transparent'}`,
                    color: activeTab === tab.id ? '#7C85ED' : '#6B6B6B',
                    fontSize: '14px',
                    fontWeight: activeTab === tab.id ? '600' : '400'
                  }}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  {tab.count > 0 && (
                    <span style={{
                      background: activeTab === tab.id ? '#7C85ED' : '#E5E5E5',
                      color: activeTab === tab.id ? 'white' : '#6B6B6B',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '700'
                    }}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Team Members Tab */}
            {activeTab === 'members' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '700'
                  }}>
                    Member Management
                  </h3>
                  <Button
                    onClick={() => setShowInviteModal(true)}
                    style={{
                      background: '#7C85ED',
                      borderColor: '#7C85ED'
                    }}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Invite Member
                  </Button>
                </div>

                <div className="space-y-3">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-4 flex items-center justify-between"
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '16px',
                        border: '1px solid #E5E5E5'
                      }}
                    >
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          background: roleConfig[member.role].color,
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '18px',
                          fontWeight: '700'
                        }}>
                          {member.name.charAt(0)}
                        </div>

                        {/* Info */}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span style={{
                              fontSize: '14px',
                              fontWeight: '600'
                            }}>
                              {member.name}
                            </span>
                            {member.status === 'pending' && (
                              <span style={{
                                fontSize: '11px',
                                padding: '2px 8px',
                                borderRadius: '6px',
                                background: '#FEF3C7',
                                color: '#92400E'
                              }}>
                                Pending
                              </span>
                            )}
                          </div>
                          <div style={{
                            fontSize: '13px',
                            color: 'var(--text-muted)'
                          }}>
                            {member.email}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {/* Role Badge */}
                        <div>
                          <div style={{
                            padding: '6px 12px',
                            borderRadius: '8px',
                            background: roleConfig[member.role].bgColor,
                            color: roleConfig[member.role].color,
                            fontSize: '13px',
                            fontWeight: '600',
                            marginBottom: '4px'
                          }}>
                            {roleConfig[member.role].label}
                          </div>
                          <div style={{
                            fontSize: '11px',
                            color: '#9CA3AF',
                            textAlign: 'center'
                          }}>
                            Joined {member.joinedAt}
                          </div>
                        </div>

                        {/* Permissions */}
                        <div className="flex gap-1">
                          {roleConfig[member.role].permissions.slice(0, 3).map((perm, idx) => (
                            <div
                              key={idx}
                              style={{
                                padding: '4px 8px',
                                borderRadius: '6px',
                                background: '#F5F5F5',
                                fontSize: '11px',
                                color: 'var(--text-muted)'
                              }}
                            >
                              {perm}
                            </div>
                          ))}
                        </div>

                        {/* Remove button (only show for non-owners) */}
                        {member.role !== 'owner' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveMember(member.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comments Tab */}
            {activeTab === 'comments' && (
              <div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  marginBottom: '24px'
                }}>
                  Document Comments & Discussion
                </h3>

                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="p-4"
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '16px',
                        border: `1px solid ${comment.resolved ? '#E5E5E5' : '#7C85ED'}`,
                        opacity: comment.resolved ? 0.6 : 1
                      }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: '#7C85ED',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px',
                            fontWeight: '700'
                          }}>
                            {comment.userName.charAt(0)}
                          </div>
                          <div>
                            <div style={{
                              fontSize: '14px',
                              fontWeight: '600',
                              marginBottom: '2px'
                            }}>
                              {comment.userName}
                            </div>
                            <div style={{
                              fontSize: '12px',
                              color: '#9CA3AF'
                            }}>
                              Line {comment.line} • {comment.timestamp}
                            </div>
                          </div>
                        </div>

                        {comment.resolved ? (
                          <div className="flex items-center gap-1" style={{
                            fontSize: '13px',
                            color: '#10B981'
                          }}>
                            <CheckCircle className="w-4 h-4" />
                            Resolved
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => handleResolveComment(comment.id)}
                            style={{
                              background: '#7C85ED',
                              borderColor: '#7C85ED'
                            }}
                          >
                            Mark Resolved
                          </Button>
                        )}
                      </div>

                      <p style={{
                        fontSize: '14px',
                        lineHeight: '1.6',
                        color: 'var(--text-primary)'
                      }}>
                        {comment.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Change Requests Tab */}
            {activeTab === 'requests' && (
              <div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  marginBottom: '24px'
                }}>
                  Change Request Review
                </h3>

                <div className="space-y-4">
                  {changeRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-5"
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '16px',
                        border: `2px solid ${
                          request.status === 'pending' ? '#FEF3C7' :
                          request.status === 'approved' ? '#D1FAE5' :
                          '#FEE2E2'
                        }`
                      }}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 style={{
                              fontSize: '14px',
                              fontWeight: '700'
                            }}>
                              {request.title}
                            </h4>
                            <span style={{
                              padding: '4px 12px',
                              borderRadius: '12px',
                              fontSize: '11px',
                              fontWeight: '600',
                              background: 
                                request.status === 'pending' ? '#FEF3C7' :
                                request.status === 'approved' ? '#D1FAE5' :
                                '#FEE2E2',
                              color:
                                request.status === 'pending' ? '#92400E' :
                                request.status === 'approved' ? '#065F46' :
                                '#991B1B'
                            }}>
                              {request.status === 'pending' ? 'Pending Review' :
                               request.status === 'approved' ? 'Approved' :
                               'Rejected'}
                            </span>
                          </div>
                          <p style={{
                            fontSize: '13px',
                            color: 'var(--text-muted)',
                            marginBottom: '8px'
                          }}>
                            {request.description}
                          </p>
                          <div style={{
                            fontSize: '12px',
                            color: '#9CA3AF'
                          }}>
                            Requested by {request.requesterName} • {request.createdAt}
                          </div>
                        </div>
                      </div>

                      {/* Changes */}
                      <div className="space-y-3 mb-4">
                        {request.changes.map((change, idx) => (
                          <div key={idx} className="p-3" style={{
                            background: '#F5F5F5',
                            borderRadius: '12px'
                          }}>
                            <div style={{
                              fontSize: '12px',
                              color: '#9CA3AF',
                              marginBottom: '8px'
                            }}>
                              Line {change.line}
                            </div>
                            
                            {/* Original */}
                            <div className="mb-2">
                              <div style={{
                                fontSize: '11px',
                                color: '#9CA3AF',
                                marginBottom: '4px'
                              }}>
                                Original:
                              </div>
                              <div style={{
                                fontSize: '13px',
                                fontFamily: 'var(--font-mono)',
                                background: '#FEE2E2',
                                padding: '8px',
                                borderRadius: '6px',
                                border: '1px solid #FCA5A5',
                                color: '#991B1B'
                              }}>
                                {change.original}
                              </div>
                            </div>

                            {/* Proposed */}
                            <div>
                              <div style={{
                                fontSize: '11px',
                                color: '#9CA3AF',
                                marginBottom: '4px'
                              }}>
                                Proposed:
                              </div>
                              <div style={{
                                fontSize: '13px',
                                fontFamily: 'var(--font-mono)',
                                background: '#D1FAE5',
                                padding: '8px',
                                borderRadius: '6px',
                                border: '1px solid #6EE7B7',
                                color: '#065F46'
                              }}>
                                {change.proposed}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons */}
                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            className="flex-1"
                            onClick={() => handleApproveRequest(request.id)}
                            style={{
                              background: '#7C85ED',
                              borderColor: '#7C85ED'
                            }}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve Changes
                          </Button>
                          <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => handleRejectRequest(request.id)}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}

                      {/* Reviewed info */}
                      {request.status !== 'pending' && request.reviewedBy && (
                        <div style={{
                          fontSize: '12px',
                          color: '#9CA3AF',
                          textAlign: 'center',
                          padding: '8px',
                          background: '#F5F5F5',
                          borderRadius: '8px'
                        }}>
                          Reviewed by {request.reviewedBy} on {request.reviewedAt?.split('T')[0]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Invite Member Modal */}
      {showInviteModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowInviteModal(false)}
        >
          <div 
            className="bg-white p-6 rounded-2xl max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
            style={{
              border: '1px solid #E5E5E5'
            }}
          >
            <h3 style={{
              fontSize: '20px',
              fontWeight: '700',
              marginBottom: '16px'
            }}>
              Invite Team Member
            </h3>

            <div className="space-y-4 mb-6">
              <div>
                <label style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  marginBottom: '8px',
                  display: 'block',
                  color: 'var(--text-primary)'
                }}>
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="colleague@company.com"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  style={{
                    fontSize: '14px'
                  }}
                />
              </div>

              <div>
                <label style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  marginBottom: '8px',
                  display: 'block',
                  color: 'var(--text-primary)'
                }}>
                  Role
                </label>
                <select
                  value={newMemberRole}
                  onChange={(e) => setNewMemberRole(e.target.value as Role)}
                  className="w-full px-3 py-2 border rounded-lg"
                  style={{
                    fontSize: '14px',
                    borderColor: '#E5E5E5'
                  }}
                >
                  <option value="viewer">Viewer - Read only</option>
                  <option value="editor">Editor - Can edit</option>
                  <option value="reviewer">Reviewer - Can review</option>
                  <option value="owner">Owner - Full access</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                className="flex-1"
                onClick={handleInviteMember}
                disabled={!newMemberEmail}
                style={{
                  background: '#7C85ED',
                  borderColor: '#7C85ED'
                }}
              >
                Send Invitation
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowInviteModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}