/**
 * DocumentsPage - Document Library & Management
 */

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Search,
  Filter,
  FolderOpen,
  FileText,
  Plus,
  MoreVertical,
  Star,
  Clock,
  Trash2,
  Copy,
  Share2,
  Grid,
  List,
  SortAsc,
  SortDesc,
  Tag
} from 'lucide-react';
import VspecLogo from '../components/VspecLogo';

interface Document {
  id: string;
  title: string;
  description: string;
  updatedAt: string;
  createdAt: string;
  category: string;
  isStarred: boolean;
  tags: string[];
}

type ViewMode = 'grid' | 'list';
type SortBy = 'updated' | 'created' | 'title';

export default function DocumentsPage() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortBy>('updated');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  useEffect(() => {
    // Load documents from localStorage or use default data
    const storedDocs = localStorage.getItem('vspec_documents');
    if (storedDocs) {
      try {
        setDocuments(JSON.parse(storedDocs));
      } catch {
        setDocuments(getDefaultDocuments());
      }
    } else {
      setDocuments(getDefaultDocuments());
    }
  }, []);

  const getDefaultDocuments = (): Document[] => [
    {
      id: '1',
      title: 'API Documentation v2.0',
      description: 'REST API endpoints and authentication guide',
      updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
      category: 'api',
      isStarred: true,
      tags: ['API', 'REST', 'v2']
    },
    {
      id: '2',
      title: 'Product Requirements Document',
      description: 'Q1 2025 feature roadmap and specifications',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
      category: 'product',
      isStarred: true,
      tags: ['PRD', 'Roadmap', 'Q1']
    },
    {
      id: '3',
      title: 'User Onboarding Flow',
      description: 'Step-by-step user onboarding documentation',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
      category: 'product',
      isStarred: false,
      tags: ['UX', 'Onboarding']
    },
    {
      id: '4',
      title: 'Database Schema Design',
      description: 'PostgreSQL database architecture and relationships',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 21).toISOString(),
      category: 'technical',
      isStarred: false,
      tags: ['Database', 'PostgreSQL', 'Schema']
    },
    {
      id: '5',
      title: 'Security Policy',
      description: 'Information security and data handling policies',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
      category: 'legal',
      isStarred: false,
      tags: ['Security', 'Policy', 'Compliance']
    },
    {
      id: '6',
      title: 'Release Notes v1.5',
      description: 'Changelog and release documentation',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      category: 'technical',
      isStarred: false,
      tags: ['Release', 'Changelog']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Documents' },
    { id: 'api', name: 'API & SDK' },
    { id: 'product', name: 'Product' },
    { id: 'technical', name: 'Technical' },
    { id: 'legal', name: 'Legal' }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const filteredDocuments = documents
    .filter(doc => {
      const matchesSearch = searchQuery === '' ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'updated':
          comparison = new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
          break;
        case 'created':
          comparison = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
      }
      return sortAsc ? -comparison : comparison;
    });

  const toggleStar = (docId: string) => {
    setDocuments(docs =>
      docs.map(doc =>
        doc.id === docId ? { ...doc, isStarred: !doc.isStarred } : doc
      )
    );
  };

  const deleteDocument = (docId: string) => {
    setDocuments(docs => docs.filter(doc => doc.id !== docId));
    setActiveMenu(null);
  };

  const duplicateDocument = (doc: Document) => {
    const newDoc: Document = {
      ...doc,
      id: Date.now().toString(),
      title: `${doc.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isStarred: false
    };
    setDocuments(docs => [newDoc, ...docs]);
    setActiveMenu(null);
  };

  const handleShare = () => {
    setShowToast('Sharing coming soon');
    setActiveMenu(null);
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA' }}>
      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '16px 24px' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Logo + Back + Title */}
          <div className="flex items-center gap-4">
            <VspecLogo size={48} variant="accent" />
            <div className="w-px h-6 bg-gray-200" />
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Dashboard</span>
            </Link>
            <div className="w-px h-6 bg-gray-200" />
            <div className="flex items-center gap-2">
              <FolderOpen className="w-5 h-5" style={{ color: '#7C85ED' }} />
              <h1 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>My Documents</h1>
            </div>
          </div>
          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/workspace')}
              className="flex items-center gap-2"
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                background: '#7C85ED',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              <Plus className="w-4 h-4" />
              New Document
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {/* Search and Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#9CA3AF' }} />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 12px 12px 44px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
          <div className="flex gap-2">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                fontSize: '14px',
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              <option value="updated">Last Updated</option>
              <option value="created">Date Created</option>
              <option value="title">Title</option>
            </select>
            <button
              onClick={() => setSortAsc(!sortAsc)}
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              {sortAsc ? <SortAsc className="w-5 h-5" style={{ color: '#6B7280' }} /> : <SortDesc className="w-5 h-5" style={{ color: '#6B7280' }} />}
            </button>
            {/* View Mode Toggle */}
            <div className="flex" style={{ border: '1px solid #E5E7EB', borderRadius: '8px', overflow: 'hidden' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '10px',
                  border: 'none',
                  background: viewMode === 'grid' ? '#7C85ED' : '#fff',
                  cursor: 'pointer'
                }}
              >
                <Grid className="w-5 h-5" style={{ color: viewMode === 'grid' ? '#fff' : '#6B7280' }} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '10px',
                  border: 'none',
                  borderLeft: '1px solid #E5E7EB',
                  background: viewMode === 'list' ? '#7C85ED' : '#fff',
                  cursor: 'pointer'
                }}
              >
                <List className="w-5 h-5" style={{ color: viewMode === 'list' ? '#fff' : '#6B7280' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '100px',
                border: 'none',
                background: selectedCategory === cat.id ? '#7C85ED' : '#F3F4F6',
                color: selectedCategory === cat.id ? '#fff' : '#6B7280',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Document Count */}
        <div className="mb-4">
          <p style={{ fontSize: '14px', color: '#6B7280' }}>
            {filteredDocuments.length} document{filteredDocuments.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Documents Grid/List */}
        {filteredDocuments.length === 0 ? (
          <div
            className="text-center py-16"
            style={{
              background: '#fff',
              borderRadius: '16px',
              border: '1px solid #E5E7EB'
            }}
          >
            <FileText className="w-12 h-12 mx-auto mb-4" style={{ color: '#D1D5DB' }} />
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1F2937', marginBottom: '8px' }}>
              No documents found
            </h3>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '16px' }}>
              {searchQuery ? 'Try a different search term' : 'Create your first document to get started'}
            </p>
            <button
              onClick={() => navigate('/workspace')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                background: '#7C85ED',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Create Document
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocuments.map(doc => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group"
                style={{
                  background: '#fff',
                  borderRadius: '12px',
                  border: '1px solid #E5E7EB',
                  overflow: 'hidden'
                }}
              >
                <Link
                  to={`/workspace?doc=${doc.id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          background: 'rgba(124, 133, 237, 0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <FileText className="w-5 h-5" style={{ color: '#7C85ED' }} />
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleStar(doc.id);
                        }}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                      >
                        <Star
                          className="w-5 h-5"
                          style={{
                            color: doc.isStarred ? '#F59E0B' : '#D1D5DB',
                            fill: doc.isStarred ? '#F59E0B' : 'none'
                          }}
                        />
                      </button>
                    </div>
                    <h3 style={{
                      fontSize: '15px',
                      fontWeight: '600',
                      color: '#1F2937',
                      marginBottom: '6px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {doc.title}
                    </h3>
                    <p style={{
                      fontSize: '13px',
                      color: '#6B7280',
                      marginBottom: '12px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical'
                    }}>
                      {doc.description}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap mb-3">
                      {doc.tags.slice(0, 2).map(tag => (
                        <span
                          key={tag}
                          style={{
                            padding: '2px 8px',
                            borderRadius: '4px',
                            background: '#F3F4F6',
                            color: '#6B7280',
                            fontSize: '11px'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1" style={{ color: '#9CA3AF', fontSize: '12px' }}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatDate(doc.updatedAt)}</span>
                    </div>
                  </div>
                </Link>
                {/* Menu Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMenu(activeMenu === doc.id ? null : doc.id);
                  }}
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: '#fff',
                    border: '1px solid #E5E7EB',
                    borderRadius: '6px',
                    padding: '4px',
                    cursor: 'pointer'
                  }}
                >
                  <MoreVertical className="w-4 h-4" style={{ color: '#6B7280' }} />
                </button>
                {/* Dropdown Menu */}
                {activeMenu === doc.id && (
                  <div
                    className="absolute top-12 right-4 z-10"
                    style={{
                      background: '#fff',
                      borderRadius: '8px',
                      border: '1px solid #E5E7EB',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      minWidth: '160px'
                    }}
                  >
                    <button
                      onClick={() => duplicateDocument(doc)}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <Copy className="w-4 h-4" style={{ color: '#6B7280' }} />
                      <span style={{ fontSize: '14px', color: '#374151' }}>Duplicate</span>
                    </button>
                    <button
                      onClick={handleShare}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <Share2 className="w-4 h-4" style={{ color: '#6B7280' }} />
                      <span style={{ fontSize: '14px', color: '#374151' }}>Share</span>
                    </button>
                    <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <Trash2 className="w-4 h-4" style={{ color: '#DC2626' }} />
                      <span style={{ fontSize: '14px', color: '#DC2626' }}>Delete</span>
                    </button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredDocuments.map(doc => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group"
                style={{
                  background: '#fff',
                  borderRadius: '8px',
                  border: '1px solid #E5E7EB'
                }}
              >
                <Link
                  to={`/workspace?doc=${doc.id}`}
                  className="flex items-center gap-4 p-4"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'rgba(124, 133, 237, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <FileText className="w-4 h-4" style={{ color: '#7C85ED' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                      {doc.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {doc.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1" style={{ color: '#9CA3AF', fontSize: '12px' }}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatDate(doc.updatedAt)}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleStar(doc.id);
                      }}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
                    >
                      <Star
                        className="w-4 h-4"
                        style={{
                          color: doc.isStarred ? '#F59E0B' : '#D1D5DB',
                          fill: doc.isStarred ? '#F59E0B' : 'none'
                        }}
                      />
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Click outside to close menu */}
      {activeMenu && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setActiveMenu(null)}
        />
      )}

      {/* Toast notification */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#1F2937',
            color: '#FFFFFF',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 500,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 1000,
          }}
        >
          {showToast}
        </motion.div>
      )}
    </div>
  );
}
