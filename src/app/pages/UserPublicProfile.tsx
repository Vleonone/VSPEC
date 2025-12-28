import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Heart, 
  MessageCircle, 
  Eye,
  Calendar,
  MapPin,
  Link2,
  Twitter,
  Github,
  Linkedin,
  ArrowLeft,
  BarChart3
} from 'lucide-react';
import VspecLogo from '../components/VspecLogo';
import { ListEmptyStateIllustrated } from '../components/EmptyStateWithIllustration';

// Mock data
const mockUser = {
  username: 'alice',
  name: 'Alice Chen',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
  bio: 'Research Scientist specializing in Natural Language Processing and AI Ethics',
  location: 'San Francisco, CA',
  website: 'https://alice-research.com',
  joinedAt: '2024-01-15',
  social: {
    twitter: 'alice_research',
    github: 'alice-chen',
    linkedin: 'alice-chen-phd'
  },
  stats: {
    documents: 12,
    views: 15420,
    likes: 892,
    followers: 234
  }
};

const mockDocuments = [
  {
    id: '1',
    title: 'Advances in Transformer Architecture for NLP',
    slug: 'transformer-architecture-nlp',
    description: 'A comprehensive study on the latest improvements in transformer models and their applications in natural language processing tasks.',
    publishedAt: '2024-12-15',
    stats: {
      views: 3245,
      likes: 156,
      comments: 23
    },
    tags: ['NLP', 'Transformers', 'Deep Learning']
  },
  {
    id: '2',
    title: 'Ethical Considerations in AI Development',
    slug: 'ai-ethics-considerations',
    description: 'Exploring the moral and ethical implications of artificial intelligence systems in modern society.',
    publishedAt: '2024-12-10',
    stats: {
      views: 2876,
      likes: 189,
      comments: 45
    },
    tags: ['AI Ethics', 'Philosophy', 'Society']
  },
  {
    id: '3',
    title: 'Fine-tuning Large Language Models: Best Practices',
    slug: 'llm-finetuning-guide',
    description: 'Practical guide to fine-tuning large language models with limited computational resources.',
    publishedAt: '2024-12-05',
    stats: {
      views: 5234,
      likes: 312,
      comments: 67
    },
    tags: ['LLM', 'Machine Learning', 'Tutorial']
  },
  {
    id: '4',
    title: 'Multi-modal Learning: Bridging Vision and Language',
    slug: 'multimodal-learning',
    description: 'Research on integrating computer vision and natural language processing for enhanced AI understanding.',
    publishedAt: '2024-11-28',
    stats: {
      views: 1892,
      likes: 98,
      comments: 18
    },
    tags: ['Computer Vision', 'NLP', 'Research']
  }
];

export default function UserPublicProfile() {
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  
  // Simulate empty state - change this to [] to see empty state
  const hasDocuments = mockDocuments.length > 0;

  const sortedDocs = [...mockDocuments].sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    } else {
      return b.stats.views - a.stats.views;
    }
  });

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'var(--color-bg-base)',
        fontFamily: 'Inter, sans-serif'
      }}
    >
      {/* Top Navigation */}
      <nav
        className="border-b"
        style={{
          borderColor: 'var(--color-border)',
          background: 'var(--color-surface)'
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="transition-transform group-hover:scale-110 duration-300">
              <VspecLogo size={48} variant="accent" />
            </div>
            <span style={{
              fontSize: '22px',
              fontWeight: 700,
              color: '#7C85ED',
              letterSpacing: '-0.02em'
            }}>
              VSPEC
            </span>
          </Link>

          <Link
            to="/explore"
            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
            style={{
              background: 'var(--color-bg-subtle)',
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-functional-size)',
              fontWeight: 500,
              textDecoration: 'none'
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Gallery
          </Link>
        </div>
      </nav>

      {/* Profile Header */}
      <div
        className="border-b"
        style={{
          borderColor: 'var(--color-border)',
          background: 'var(--color-surface)'
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <img
                src={mockUser.avatar}
                alt={mockUser.name}
                className="w-32 h-32 rounded-full"
                style={{
                  border: '4px solid var(--color-border)',
                  background: 'var(--color-bg-subtle)'
                }}
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 style={{
                fontSize: '36px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '8px'
              }}>
                {mockUser.name}
              </h1>

              <div style={{
                fontSize: 'var(--font-functional-size)',
                color: 'var(--color-text-muted)',
                marginBottom: '16px'
              }}>
                @{mockUser.username}
              </div>

              <p style={{
                fontSize: 'var(--font-structural-size)',
                color: 'var(--color-text-secondary)',
                marginBottom: '16px',
                lineHeight: '1.6',
                maxWidth: '600px'
              }}>
                {mockUser.bio}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 mb-6">
                {mockUser.location && (
                  <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                    <MapPin className="w-4 h-4" />
                    <span style={{ fontSize: 'var(--text-sm)' }}>{mockUser.location}</span>
                  </div>
                )}
                {mockUser.website && (
                  <a
                    href={mockUser.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors"
                    style={{
                      color: 'var(--color-primary)',
                      fontSize: 'var(--text-sm)',
                      textDecoration: 'none'
                    }}
                  >
                    <Link2 className="w-4 h-4" />
                    {mockUser.website.replace('https://', '')}
                  </a>
                )}
                <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                  <Calendar className="w-4 h-4" />
                  <span style={{ fontSize: 'var(--text-sm)' }}>
                    Joined {new Date(mockUser.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mb-6">
                {mockUser.social.twitter && (
                  <a
                    href={`https://twitter.com/${mockUser.social.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-all duration-300"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      color: 'var(--color-text-secondary)'
                    }}
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                {mockUser.social.github && (
                  <a
                    href={`https://github.com/${mockUser.social.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-all duration-300"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      color: 'var(--color-text-secondary)'
                    }}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {mockUser.social.linkedin && (
                  <a
                    href={`https://linkedin.com/in/${mockUser.social.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-all duration-300"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      color: 'var(--color-text-secondary)'
                    }}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Documents', value: mockUser.stats.documents },
                  { label: 'Total Views', value: mockUser.stats.views.toLocaleString() },
                  { label: 'Likes', value: mockUser.stats.likes.toLocaleString() },
                  { label: 'Followers', value: mockUser.stats.followers.toLocaleString() }
                ].map((stat) => (
                  <div key={stat.label}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: 700,
                      color: 'var(--color-text-primary)'
                    }}>
                      {stat.value}
                    </div>
                    <div style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)'
                    }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        {/* Controls */}
        <div className="flex items-center justify-between mb-8">
          <h2 style={{
            fontSize: '28px',
            fontWeight: 600,
            color: 'var(--color-text-primary)'
          }}>
            Published Documents
          </h2>

          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('latest')}
              className="px-4 py-2 rounded-lg transition-all duration-300"
              style={{
                background: sortBy === 'latest' ? 'var(--color-primary)' : 'var(--color-bg-subtle)',
                color: sortBy === 'latest' ? '#FFFFFF' : 'var(--color-text-secondary)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                border: 'none'
              }}
            >
              Latest
            </button>
            <button
              onClick={() => setSortBy('popular')}
              className="px-4 py-2 rounded-lg transition-all duration-300"
              style={{
                background: sortBy === 'popular' ? 'var(--color-primary)' : 'var(--color-bg-subtle)',
                color: sortBy === 'popular' ? '#FFFFFF' : 'var(--color-text-secondary)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                border: 'none'
              }}
            >
              Popular
            </button>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hasDocuments ? (
            sortedDocs.map((doc) => (
              <Link
                key={doc.id}
                to={`/@${mockUser.username}/${doc.slug}`}
                className="group block"
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="h-full p-6 rounded-2xl transition-all duration-500"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)';
                    e.currentTarget.style.borderColor = '#D4D4D4';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      color: 'var(--color-primary)'
                    }}
                  >
                    <FileText className="w-6 h-6" />
                  </div>

                  {/* Content */}
                  <h3 style={{
                    fontSize: '20px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                    lineHeight: '1.4'
                  }}>
                    {doc.title}
                  </h3>

                  <p style={{
                    fontSize: 'var(--font-functional-size)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '16px',
                    lineHeight: '1.6'
                  }}>
                    {doc.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {doc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full"
                        style={{
                          background: 'var(--color-bg-subtle)',
                          color: 'var(--color-text-secondary)',
                          fontSize: 'var(--text-xs)',
                          fontWeight: 500
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex items-center gap-1.5" style={{ color: 'var(--color-text-muted)' }}>
                      <Eye className="w-4 h-4" />
                      <span style={{ fontSize: 'var(--text-sm)' }}>{doc.stats.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5" style={{ color: 'var(--color-text-muted)' }}>
                      <Heart className="w-4 h-4" />
                      <span style={{ fontSize: 'var(--text-sm)' }}>{doc.stats.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5" style={{ color: 'var(--color-text-muted)' }}>
                      <MessageCircle className="w-4 h-4" />
                      <span style={{ fontSize: 'var(--text-sm)' }}>{doc.stats.comments}</span>
                    </div>
                    <div className="flex-1" />
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      {new Date(doc.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-2">
              <ListEmptyStateIllustrated 
                type="unresolved"
                context="published documents"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}