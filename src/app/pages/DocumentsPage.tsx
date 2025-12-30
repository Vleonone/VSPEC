/**
 * DocumentsPage - Document Library & Management
 * Uses main documentStore for persistent storage
 */

import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Search,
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
} from 'lucide-react';
import VspecLogo from '../components/VspecLogo';
import { useDocumentStore, type Document } from '../stores/documentStore';
import { useTranslation } from '../stores/i18nStore';
import LanguageSelector from '../components/LanguageSelector';

type ViewMode = 'grid' | 'list';
type SortBy = 'updated' | 'created' | 'title';

export default function DocumentsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Use main document store
  const documents = useDocumentStore((state) => state.documents);
  const deleteDocument = useDocumentStore((state) => state.deleteDocument);
  const duplicateDocumentAction = useDocumentStore((state) => state.duplicateDocument);
  const updateDocument = useDocumentStore((state) => state.updateDocument);
  const initializeDefaultDocuments = useDocumentStore((state) => state.initializeDefaultDocuments);

  // Local UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortBy>('updated');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Initialize default documents on first load
  useEffect(() => {
    initializeDefaultDocuments();
  }, [initializeDefaultDocuments]);

  const categories = useMemo(() => [
    { id: 'all', name: t.workspace.documentsPage.allDocuments },
    { id: 'api', name: 'API & SDK' },
    { id: 'product', name: 'Product' },
    { id: 'technical', name: 'Technical' },
    { id: 'legal', name: 'Legal' },
    { id: 'other', name: 'Other' }
  ], [t]);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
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

  // Get excerpt from content for description
  const getExcerpt = (content: string, maxLength: number = 100): string => {
    if (!content) return '';
    // Strip markdown/HTML and get plain text
    const plainText = content.replace(/[#*_`\[\]]/g, '').trim();
    if (plainText.length <= maxLength) return plainText;
    return plainText.substring(0, maxLength).trim() + '...';
  };

  const filteredDocuments = useMemo(() => {
    // Filter out deleted documents first
    let docs = documents.filter(doc => !doc.isDeleted);

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      docs = docs.filter(doc =>
        doc.title.toLowerCase().includes(query) ||
        doc.content.toLowerCase().includes(query) ||
        doc.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      docs = docs.filter(doc => doc.category === selectedCategory);
    }

    // Sort
    docs = [...docs].sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'updated':
          comparison = b.updatedAt - a.updatedAt;
          break;
        case 'created':
          comparison = b.createdAt - a.createdAt;
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
      }
      return sortAsc ? -comparison : comparison;
    });

    return docs;
  }, [documents, searchQuery, selectedCategory, sortBy, sortAsc]);

  const toggleStar = (docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      updateDocument(docId, { isFavorite: !doc.isFavorite });
    }
  };

  const handleDelete = (docId: string) => {
    deleteDocument(docId);
    setActiveMenu(null);
  };

  const handleDuplicate = (doc: Document) => {
    duplicateDocumentAction(doc.id);
    setActiveMenu(null);
  };

  const handleShare = () => {
    setShowToast(t.workspace.documentsPage.sharingComingSoon);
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
              <h1 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>
                {t.workspace.documentsPage.title}
              </h1>
            </div>
          </div>
          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <LanguageSelector variant="compact" />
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
              {t.workspace.documentsPage.newDocument}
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
              placeholder={t.workspace.documentsPage.searchPlaceholder}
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
              <option value="updated">{t.workspace.documentsPage.lastUpdated}</option>
              <option value="created">{t.workspace.documentsPage.dateCreated}</option>
              <option value="title">{t.workspace.documentsPage.sortByTitle}</option>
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
              {t.workspace.documentsPage.noDocuments}
            </h3>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '16px' }}>
              {searchQuery ? t.workspace.documentsPage.tryDifferentSearch : t.workspace.documentsPage.createFirst}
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
              {t.workspace.documentsPage.newDocument}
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
                            color: doc.isFavorite ? '#F59E0B' : '#D1D5DB',
                            fill: doc.isFavorite ? '#F59E0B' : 'none'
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
                      {getExcerpt(doc.content)}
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
                      onClick={() => handleDuplicate(doc)}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <Copy className="w-4 h-4" style={{ color: '#6B7280' }} />
                      <span style={{ fontSize: '14px', color: '#374151' }}>{t.workspace.documentsPage.duplicate}</span>
                    </button>
                    <button
                      onClick={handleShare}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <Share2 className="w-4 h-4" style={{ color: '#6B7280' }} />
                      <span style={{ fontSize: '14px', color: '#374151' }}>{t.workspace.documentsPage.share}</span>
                    </button>
                    <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <Trash2 className="w-4 h-4" style={{ color: '#DC2626' }} />
                      <span style={{ fontSize: '14px', color: '#DC2626' }}>{t.workspace.documentsPage.delete}</span>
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
                      {getExcerpt(doc.content, 80)}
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
                          color: doc.isFavorite ? '#F59E0B' : '#D1D5DB',
                          fill: doc.isFavorite ? '#F59E0B' : 'none'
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
