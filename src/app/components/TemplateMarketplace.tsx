/**
 * Template Marketplace
 * Professional templates for specification & documentation
 * Now with real template content and document creation
 */

import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText, Download, Star, Check, Search, X,
  ArrowLeft, Home, Code, Receipt, Scale,
  Briefcase, Cpu, Shield, FileCheck, Layers, Zap,
  Eye, Plus, Sparkles
} from 'lucide-react';
import VspecLogoWithWordmark from './VspecLogoWithWordmark';
import { useTemplateStore, type Template, type TemplateCategory } from '../stores/templateStore';
import { createDocumentFromTemplate, extractVariables, previewTemplateWithSampleData } from '../services/templateService';

// Category definitions with icons
const CATEGORIES = [
  { id: 'all', name: 'All Templates', icon: Layers },
  { id: 'invoice', name: 'Invoices', icon: Receipt },
  { id: 'legal', name: 'Legal', icon: Scale },
  { id: 'api', name: 'API & SDK', icon: Code },
  { id: 'product', name: 'Product', icon: Briefcase },
  { id: 'technical', name: 'Technical', icon: Cpu },
  { id: 'sop', name: 'SOP & Process', icon: FileCheck },
  { id: 'startup', name: 'Startup', icon: Zap },
];

// Subcategory labels
const SUBCATEGORY_LABELS: Record<string, string> = {
  tech: 'Tech/IT',
  retail: 'Retail',
  service: 'Services',
  manufacturing: 'Manufacturing',
  nda: 'NDA',
  service_agreement: 'Service',
  employment: 'Employment',
  privacy: 'Privacy',
  terms: 'Terms',
};

export default function TemplateMarketplace() {
  const navigate = useNavigate();
  const { templates, installedTemplateIds, installTemplate, trackUsage } = useTemplateStore();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [showUseDialog, setShowUseDialog] = useState<Template | null>(null);
  const [customTitle, setCustomTitle] = useState('');

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return templates.filter(t => {
      const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
      const matchesPriceFilter = priceFilter === 'all' ||
        (priceFilter === 'free' && t.isFree) ||
        (priceFilter === 'paid' && !t.isFree);
      const matchesSearch =
        searchQuery === '' ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesPriceFilter && matchesSearch;
    });
  }, [templates, selectedCategory, priceFilter, searchQuery]);

  // Stats
  const freeCount = templates.filter(t => t.isFree).length;
  const paidCount = templates.filter(t => !t.isFree).length;

  // Handle use template
  const handleUseTemplate = (template: Template) => {
    setShowUseDialog(template);
    setCustomTitle(template.name);
  };

  // Create document from template
  const handleCreateDocument = () => {
    if (!showUseDialog) return;

    const docId = createDocumentFromTemplate(
      showUseDialog,
      customTitle || showUseDialog.name
    );

    installTemplate(showUseDialog.id);
    setShowUseDialog(null);
    setCustomTitle('');

    // Navigate to workspace with the new document
    navigate(`/workspace?doc=${docId}`);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg-base, #FAFAFA)' }}>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50" style={{
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
            <div className="w-px h-6 bg-gray-200" />
            <VspecLogoWithWordmark size={28} />
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm">Home</span>
          </Link>
        </div>
      </header>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Template Marketplace
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Professional documentation templates • Invoices, Contracts, Legal docs & more
          </p>
        </div>

        {/* Price Filter Tabs */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <button
            onClick={() => setPriceFilter('all')}
            className="px-4 py-2 rounded-lg font-medium transition-all"
            style={{
              background: priceFilter === 'all' ? 'var(--text-primary)' : 'rgba(0,0,0,0.04)',
              color: priceFilter === 'all' ? '#FFFFFF' : 'var(--text-primary)',
            }}
          >
            All ({templates.length})
          </button>
          <button
            onClick={() => setPriceFilter('free')}
            className="px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
            style={{
              background: priceFilter === 'free' ? '#6B7280' : 'rgba(107, 114, 128, 0.1)',
              color: priceFilter === 'free' ? '#FFFFFF' : '#6B7280',
            }}
          >
            <span>🆓</span> Free ({freeCount})
          </button>
          <button
            onClick={() => setPriceFilter('paid')}
            className="px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
            style={{
              background: priceFilter === 'paid' ? '#6C63FF' : 'rgba(124, 133, 237, 0.1)',
              color: priceFilter === 'paid' ? '#FFFFFF' : '#6C63FF',
            }}
          >
            <span>⭐</span> Premium ({paidCount})
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border transition-all"
              style={{
                background: '#FFFFFF',
                borderColor: 'rgba(0,0,0,0.1)',
                outline: 'none',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              </button>
            )}
          </div>
        </div>

        {/* Category Tags */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="px-4 py-2 rounded-full font-medium transition-all whitespace-nowrap flex items-center gap-2"
                style={{
                  background: isActive ? '#6C63FF' : 'rgba(0,0,0,0.04)',
                  color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                }}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Template Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 mb-4 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.04)' }}>
              <FileText className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              No templates found
            </h3>
            <p className="text-sm max-w-sm mb-4" style={{ color: 'var(--text-muted)' }}>
              {searchQuery
                ? `No templates match "${searchQuery}"`
                : 'No templates available for the selected filters.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setPriceFilter('all');
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{ background: '#6C63FF', color: '#FFFFFF' }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredTemplates.map(template => {
                const isInstalled = installedTemplateIds.has(template.id);
                return (
                  <motion.div
                    key={template.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="rounded-xl overflow-hidden transition-shadow hover:shadow-lg relative"
                    style={{
                      background: '#FFFFFF',
                      border: template.isFeatured ? '2px solid #6C63FF' : '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    {/* Badge Area */}
                    <div className="absolute top-3 left-3 z-10 flex gap-2">
                      {template.isFree ? (
                        <span className="px-2.5 py-1 text-xs font-bold rounded-full shadow-sm"
                          style={{ background: '#6B7280', color: '#FFFFFF' }}>
                          FREE
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-xs font-bold rounded-full shadow-sm"
                          style={{ background: 'linear-gradient(135deg, #6C63FF 0%, #6366F1 100%)', color: '#FFFFFF' }}>
                          ${template.price}
                        </span>
                      )}
                      {template.isNew && (
                        <span className="px-2.5 py-1 text-xs font-bold rounded-full shadow-sm"
                          style={{ background: '#F59E0B', color: '#FFFFFF' }}>
                          NEW
                        </span>
                      )}
                      {template.subcategory && (
                        <span className="px-2.5 py-1 text-xs font-medium rounded-full"
                          style={{ background: 'rgba(0,0,0,0.06)', color: 'var(--text-muted)' }}>
                          {SUBCATEGORY_LABELS[template.subcategory] || template.subcategory}
                        </span>
                      )}
                    </div>

                    {/* Preview Image Area */}
                    <div
                      className="h-36 flex items-center justify-center cursor-pointer"
                      onClick={() => setPreviewTemplate(template)}
                      style={{
                        background: template.isFree
                          ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)'
                          : 'linear-gradient(135deg, rgba(124, 133, 237, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
                      }}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-12 h-12" style={{ color: template.isFree ? '#9CA3AF' : '#6C63FF' }} />
                        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                          Click to preview
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-semibold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                        {template.name}
                      </h3>
                      <p className="text-sm mb-3 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                        {template.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {template.tags.slice(0, 3).map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs rounded"
                            style={{ background: 'rgba(0,0,0,0.04)', color: 'var(--text-muted)' }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                        <div className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          {template.downloads.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4" style={{ fill: '#FBBF24', color: '#FBBF24' }} />
                          {template.rating}
                        </div>
                        <span className="text-xs">by {template.author}</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleUseTemplate(template)}
                          className="flex-1 py-2.5 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                          style={{
                            background: isInstalled ? 'rgba(124, 133, 237, 0.1)' : template.isFree ? 'var(--text-primary)' : '#6C63FF',
                            color: isInstalled ? '#6C63FF' : '#FFFFFF',
                          }}
                        >
                          {isInstalled ? (
                            <>
                              <Check className="w-4 h-4" />
                              Use Again
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              Use Template
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => setPreviewTemplate(template)}
                          className="px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                          style={{ border: '1px solid rgba(0,0,0,0.1)', color: 'var(--text-primary)' }}
                        >
                          <Eye className="w-4 h-4" />
                          Preview
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Become a Contributor */}
        <div className="mt-12 p-8 rounded-2xl text-center text-white"
          style={{ background: 'linear-gradient(135deg, #6C63FF 0%, #6366F1 100%)' }}>
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h3 className="text-2xl font-bold mb-3">Become a Template Contributor</h3>
          <p className="mb-6 opacity-90 max-w-lg mx-auto">
            Share your professional templates and earn 50% commission on every sale.
            Help others while building passive income.
          </p>
          <button className="px-6 py-3 rounded-lg font-medium transition-colors"
            style={{ background: '#FFFFFF', color: '#6C63FF' }}>
            Submit Your Template
          </button>
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
            onClick={() => setPreviewTemplate(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden flex flex-col"
              style={{ background: '#FFFFFF' }}
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(0,0,0,0.06)', background: '#FFFFFF' }}>
                <div>
                  <h3 className="font-semibold text-lg" style={{ color: '#1A1A1A' }}>
                    {previewTemplate.name}
                  </h3>
                  <p className="text-sm" style={{ color: '#6B7280' }}>
                    {previewTemplate.description}
                  </p>
                </div>
                <button onClick={() => setPreviewTemplate(null)} className="p-2 rounded-lg transition-colors hover:bg-gray-100" style={{ color: '#6B7280' }}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content - Template Preview */}
              <div className="flex-1 overflow-auto p-6" style={{ background: '#FAFAFA' }}>
                <div className="prose prose-sm max-w-none p-6 rounded-xl" style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <pre className="whitespace-pre-wrap text-sm" style={{
                    fontFamily: 'var(--font-sans)',
                    lineHeight: '1.8',
                    color: '#1A1A1A',
                    background: 'transparent',
                    margin: 0,
                    padding: 0,
                  }}>
                    {previewTemplateWithSampleData(previewTemplate)}
                  </pre>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 flex items-center justify-between" style={{ borderTop: '1px solid rgba(0,0,0,0.06)', background: '#FFFFFF' }}>
                <div className="flex items-center gap-4 text-sm" style={{ color: '#6B7280' }}>
                  <span className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    {previewTemplate.downloads.toLocaleString()} downloads
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4" style={{ fill: '#FBBF24', color: '#FBBF24' }} />
                    {previewTemplate.rating} rating
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setPreviewTemplate(null)}
                    className="px-4 py-2 rounded-lg font-medium"
                    style={{ border: '1px solid rgba(0,0,0,0.1)', color: '#1A1A1A', background: '#FFFFFF' }}
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setPreviewTemplate(null);
                      handleUseTemplate(previewTemplate);
                    }}
                    className="px-6 py-2 rounded-lg font-medium text-white flex items-center gap-2"
                    style={{ background: '#6C63FF' }}
                  >
                    <Plus className="w-4 h-4" />
                    Use This Template
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Use Template Dialog */}
      <AnimatePresence>
        {showUseDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
            onClick={() => setShowUseDialog(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-2xl overflow-hidden"
              style={{ background: '#FFFFFF' }}
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Create from Template
                </h3>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                  A new document will be created based on "{showUseDialog.name}"
                </p>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                    Document Title
                  </label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={e => setCustomTitle(e.target.value)}
                    placeholder="Enter document title..."
                    className="w-full px-4 py-3 rounded-xl border transition-all"
                    style={{ borderColor: 'rgba(0,0,0,0.1)', outline: 'none' }}
                    autoFocus
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowUseDialog(null)}
                    className="flex-1 px-4 py-3 rounded-xl font-medium transition-colors"
                    style={{ border: '1px solid rgba(0,0,0,0.1)', color: 'var(--text-primary)' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateDocument}
                    className="flex-1 px-4 py-3 rounded-xl font-medium text-white transition-colors flex items-center justify-center gap-2"
                    style={{ background: '#6C63FF' }}
                  >
                    <FileText className="w-4 h-4" />
                    Create Document
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
