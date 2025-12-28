/**
 * Document Structure Graph Generator
 * Obsidian-inspired sidebar layout with dark theme
 */

import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Network, Tag, FileText, Link as LinkIcon, Sparkles, Upload,
  File, X, ChevronRight, ChevronDown, Folder, FolderOpen,
  Trash2, RefreshCw, Download, Settings, Search, ArrowLeft, Home,
  List, GitBranch
} from 'lucide-react';
import VspecLogoWithWordmark from './VspecLogoWithWordmark';

interface GraphNode {
  id: string;
  title: string;
  type: 'document' | 'section' | 'reference';
  tags: string[];
  links: string[];
}

interface GraphEdge {
  from: string;
  to: string;
  type: 'references' | 'depends-on' | 'related';
}

interface StructureGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  clusters: TagCluster[];
}

interface TagCluster {
  tag: string;
  count: number;
  nodeIds: string[];
  color: string;
}

interface UploadedFile {
  name: string;
  content: string;
  type: string;
}

// Tab types for Structure Generator
type StructureTab = 'structure' | 'graph';

// Structure outline item
interface OutlineItem {
  id: string;
  level: number;
  title: string;
  lineNumber: number;
}

export function DocumentStructureGraph({ onClose, content }: { onClose?: () => void; content?: string }) {
  const [activeTab, setActiveTab] = useState<StructureTab>('structure');
  const [inputText, setInputText] = useState(content || '');
  const [graph, setGraph] = useState<StructureGraph | null>(null);
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['root']));
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  // Check if used as standalone page (no onClose prop)
  const isStandalonePage = !onClose;

  // File reading utility
  const readFileContent = (file: globalThis.File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string || '');
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  // Handle file drop
  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const textFiles = files.filter(f => 
      f.type.includes('text') || 
      f.name.endsWith('.md') || 
      f.name.endsWith('.txt') ||
      f.name.endsWith('.json') ||
      f.name.endsWith('.yaml') ||
      f.name.endsWith('.yml')
    );

    const newFiles: UploadedFile[] = [];
    for (const file of textFiles) {
      const content = await readFileContent(file);
      newFiles.push({ name: file.name, content, type: file.type });
    }
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    const combinedContent = newFiles.map(f => `--- ${f.name} ---\n${f.content}`).join('\n\n');
    setInputText(prev => prev ? `${prev}\n\n${combinedContent}` : combinedContent);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles(prev => prev.filter(f => f.name !== fileName));
  };

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const pastedText = e.clipboardData.getData('text');
    if (pastedText) {
      setInputText(prev => prev + pastedText);
    }
  }, []);

  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Parse headings from input text for outline
    const lines = inputText.split('\n');
    const parsedOutline: OutlineItem[] = [];
    lines.forEach((line, index) => {
      const h1Match = line.match(/^# (.+)$/);
      const h2Match = line.match(/^## (.+)$/);
      const h3Match = line.match(/^### (.+)$/);
      const h4Match = line.match(/^#### (.+)$/);

      if (h1Match) {
        parsedOutline.push({ id: `h-${index}`, level: 1, title: h1Match[1], lineNumber: index + 1 });
      } else if (h2Match) {
        parsedOutline.push({ id: `h-${index}`, level: 2, title: h2Match[1], lineNumber: index + 1 });
      } else if (h3Match) {
        parsedOutline.push({ id: `h-${index}`, level: 3, title: h3Match[1], lineNumber: index + 1 });
      } else if (h4Match) {
        parsedOutline.push({ id: `h-${index}`, level: 4, title: h4Match[1], lineNumber: index + 1 });
      }
    });

    // If no headings found, create default outline
    if (parsedOutline.length === 0) {
      parsedOutline.push(
        { id: 'h-1', level: 1, title: 'Document Overview', lineNumber: 1 },
        { id: 'h-2', level: 2, title: 'Introduction', lineNumber: 5 },
        { id: 'h-3', level: 2, title: 'Main Content', lineNumber: 15 },
        { id: 'h-4', level: 3, title: 'Details', lineNumber: 20 },
        { id: 'h-5', level: 2, title: 'Conclusion', lineNumber: 30 }
      );
    }

    setOutline(parsedOutline);

    const mockGraph: StructureGraph = {
      nodes: [
        { id: '1', title: 'VSPEC Product Overview', type: 'document', tags: ['Product', 'Overview', 'AI'], links: ['2', '3'] },
        { id: '2', title: 'AI Document Review', type: 'section', tags: ['AI', 'Feature', 'Quality'], links: ['4'] },
        { id: '3', title: 'Collaboration System', type: 'section', tags: ['Collaboration', 'Real-time', 'Feature'], links: ['5'] },
        { id: '4', title: 'API Reference', type: 'reference', tags: ['API', 'Technical', 'Development'], links: [] },
        { id: '5', title: 'WebSocket Protocol', type: 'reference', tags: ['Technical', 'Collaboration', 'Protocol'], links: [] },
      ],
      edges: [
        { from: '1', to: '2', type: 'references' },
        { from: '1', to: '3', type: 'references' },
        { from: '2', to: '4', type: 'depends-on' },
        { from: '3', to: '5', type: 'depends-on' },
      ],
      clusters: [
        { tag: 'AI', count: 2, nodeIds: ['1', '2'], color: '#7C85ED' },
        { tag: 'Feature', count: 3, nodeIds: ['2', '3'], color: '#10B981' },
        { tag: 'Technical', count: 2, nodeIds: ['4', '5'], color: '#F59E0B' },
        { tag: 'Collaboration', count: 2, nodeIds: ['3', '5'], color: '#EF4444' },
      ],
    };

    setGraph(mockGraph);
    setIsGenerating(false);
    setExpandedNodes(new Set(['root', '1']));
  };

  const handleClear = () => {
    setInputText('');
    setUploadedFiles([]);
    setGraph(null);
    setOutline([]);
    setSelectedNode(null);
  };

  // Obsidian-style dark sidebar styles
  const sidebarBg = '#1E1E2E';
  const sidebarBorder = '#2D2D3D';
  const textPrimary = '#E4E4E7';
  const textMuted = '#71717A';
  const accentColor = '#7C85ED';

  return (
    <div className={isStandalonePage ? 'min-h-screen bg-gray-50' : ''}>
      {/* Navigation Header for standalone page */}
      {isStandalonePage && (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Back</span>
              </Link>
              <div className="w-px h-6 bg-gray-200" />
              <VspecLogoWithWordmark size={28} />
            </div>
            <Link 
              to="/" 
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="text-sm">Home</span>
            </Link>
          </div>
        </header>
      )}

    <div className={isStandalonePage ? 'p-6 max-w-7xl mx-auto' : ''}>
    <div 
      className="flex h-[700px] rounded-xl overflow-hidden border"
      style={{ borderColor: sidebarBorder, background: '#FAFAFA' }}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {/* Drop overlay */}
      {isDragging && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(124, 133, 237, 0.15)', backdropFilter: 'blur(4px)' }}
        >
          <div className="p-12 rounded-2xl border-2 border-dashed bg-white shadow-xl" style={{ borderColor: accentColor }}>
            <Upload className="w-16 h-16 mx-auto mb-4" style={{ color: accentColor }} />
            <p className="text-lg font-medium text-center">Drop files to analyze</p>
            <p className="text-sm text-gray-500 text-center mt-2">.md, .txt, .json, .yaml</p>
          </div>
        </div>
      )}

      {/* Left Sidebar - Obsidian Style */}
      <div 
        className="w-72 flex-shrink-0 flex flex-col"
        style={{ background: sidebarBg, borderRight: `1px solid ${sidebarBorder}` }}
      >
        {/* Sidebar Header */}
        <div className="p-4" style={{ borderBottom: `1px solid ${sidebarBorder}` }}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5" style={{ color: accentColor }} />
              <span className="font-semibold text-sm" style={{ color: textPrimary }}>Document Analyzer</span>
            </div>
            {/* Close button for modal mode */}
            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-[#2D2D3D] transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" style={{ color: textMuted }} />
              </button>
            )}
          </div>
          <span className="text-xs" style={{ color: textMuted }}>Structure analysis & relationship graph</span>

          {/* Tabs */}
          <div className="flex gap-1 mt-3 p-1 rounded-lg" style={{ background: '#2D2D3D' }}>
            <button
              onClick={() => setActiveTab('structure')}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{
                background: activeTab === 'structure' ? accentColor : 'transparent',
                color: activeTab === 'structure' ? 'white' : textMuted,
              }}
            >
              <List className="w-3.5 h-3.5" />
              Structure
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{
                background: activeTab === 'graph' ? accentColor : 'transparent',
                color: activeTab === 'graph' ? 'white' : textMuted,
              }}
            >
              <GitBranch className="w-3.5 h-3.5" />
              Graph
            </button>
          </div>
        </div>

        {/* CTA Actions - Vertical Stack */}
        <div className="p-3 space-y-2" style={{ borderBottom: `1px solid ${sidebarBorder}` }}>
          <button
            onClick={handleGenerate}
            disabled={!inputText || isGenerating}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all"
            style={{
              background: inputText && !isGenerating ? `linear-gradient(135deg, ${accentColor} 0%, #6366F1 100%)` : '#2D2D3D',
              color: inputText && !isGenerating ? 'white' : textMuted,
              cursor: inputText && !isGenerating ? 'pointer' : 'not-allowed',
            }}
          >
            <Sparkles className="w-4 h-4" />
            {isGenerating ? 'Generating...' : 'Generate Structure'}
          </button>

          <div className="flex gap-2">
            <button
              onClick={handleClear}
              disabled={!inputText && !graph}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
              style={{
                background: '#2D2D3D',
                color: inputText || graph ? textPrimary : textMuted,
                cursor: inputText || graph ? 'pointer' : 'not-allowed',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
            <button
              disabled={!graph}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
              style={{
                background: '#2D2D3D',
                color: graph ? textPrimary : textMuted,
                cursor: graph ? 'pointer' : 'not-allowed',
              }}
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>

          <button
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all hover:bg-[#2D2D3D]"
            style={{ color: textMuted }}
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>

        {/* File Tree / Uploaded Files */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="mb-4">
            <div 
              className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-[#2D2D3D]"
              onClick={() => toggleNode('root')}
            >
              {expandedNodes.has('root') ? (
                <ChevronDown className="w-4 h-4" style={{ color: textMuted }} />
              ) : (
                <ChevronRight className="w-4 h-4" style={{ color: textMuted }} />
              )}
              {expandedNodes.has('root') ? (
                <FolderOpen className="w-4 h-4" style={{ color: '#F59E0B' }} />
              ) : (
                <Folder className="w-4 h-4" style={{ color: '#F59E0B' }} />
              )}
              <span className="text-sm font-medium" style={{ color: textPrimary }}>Source Files</span>
              {uploadedFiles.length > 0 && (
                <span className="ml-auto text-xs px-1.5 py-0.5 rounded" style={{ background: '#2D2D3D', color: textMuted }}>
                  {uploadedFiles.length}
                </span>
              )}
            </div>

            {expandedNodes.has('root') && (
              <div className="ml-4 mt-1 space-y-0.5">
                {uploadedFiles.length === 0 ? (
                  <div className="px-6 py-3 text-xs" style={{ color: textMuted }}>
                    Drop files or paste content
                  </div>
                ) : (
                  uploadedFiles.map((file, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer group hover:bg-[#2D2D3D]"
                    >
                      <File className="w-4 h-4" style={{ color: textMuted }} />
                      <span className="text-sm flex-1 truncate" style={{ color: textPrimary }}>{file.name}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); removeFile(file.name); }}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#3D3D4D] transition-opacity"
                      >
                        <X className="w-3 h-3" style={{ color: textMuted }} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Generated Structure Tree */}
          {graph && (
            <div>
              <div 
                className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-[#2D2D3D]"
                onClick={() => toggleNode('structure')}
              >
                {expandedNodes.has('structure') || expandedNodes.has('1') ? (
                  <ChevronDown className="w-4 h-4" style={{ color: textMuted }} />
                ) : (
                  <ChevronRight className="w-4 h-4" style={{ color: textMuted }} />
                )}
                <Network className="w-4 h-4" style={{ color: accentColor }} />
                <span className="text-sm font-medium" style={{ color: textPrimary }}>Structure</span>
                <span className="ml-auto text-xs px-1.5 py-0.5 rounded" style={{ background: `${accentColor}30`, color: accentColor }}>
                  {graph.nodes.length}
                </span>
              </div>

              <div className="ml-4 mt-1 space-y-0.5">
                {graph.nodes.map((node) => (
                  <div 
                    key={node.id}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                      selectedNode === node.id ? 'bg-[#3D3D4D]' : 'hover:bg-[#2D2D3D]'
                    }`}
                    onClick={() => setSelectedNode(node.id)}
                  >
                    <FileText 
                      className="w-4 h-4" 
                      style={{ 
                        color: node.type === 'document' ? '#60A5FA' : 
                               node.type === 'section' ? '#34D399' : '#A78BFA' 
                      }} 
                    />
                    <span className="text-sm flex-1 truncate" style={{ color: textPrimary }}>
                      {node.title}
                    </span>
                    {node.links.length > 0 && (
                      <LinkIcon className="w-3 h-3" style={{ color: textMuted }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Tags */}
        {graph && (
          <div className="p-3" style={{ borderTop: `1px solid ${sidebarBorder}` }}>
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-4 h-4" style={{ color: textMuted }} />
              <span className="text-xs font-medium" style={{ color: textMuted }}>Tags</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {graph.clusters.slice(0, 4).map(cluster => (
                <span
                  key={cluster.tag}
                  className="px-2 py-1 rounded-full text-xs font-medium"
                  style={{ background: `${cluster.color}25`, color: cluster.color }}
                >
                  {cluster.tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Input Bar */}
        <div className="p-4 bg-white" style={{ borderBottom: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-lg font-bold" style={{ fontFamily: 'Inter, sans-serif', color: '#1F2937' }}>
              Document Analysis
            </h2>
            {graph && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: '#10B98120', color: '#10B981' }}>
                {graph.nodes.length} nodes analyzed
              </span>
            )}
          </div>
          
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onPaste={handlePaste}
              placeholder="Paste document content or drag & drop files into the sidebar..."
              className="w-full h-24 p-4 border rounded-xl resize-none focus:outline-none focus:ring-2 text-sm"
              style={{ 
                fontFamily: 'ui-monospace, monospace', 
                borderColor: '#E5E7EB',
                background: '#FAFAFA',
              }}
            />
            {!inputText && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center opacity-50">
                  <Upload className="w-6 h-6 mx-auto mb-1 text-gray-400" />
                  <p className="text-xs text-gray-400">Paste content or drop files</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Structure Tab Content */}
          {activeTab === 'structure' && (
            <>
              {outline.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <List className="w-16 h-16 mb-4 opacity-30" />
                  <p className="text-sm font-medium">No structure generated yet</p>
                  <p className="text-xs mt-1">Add content and click Generate Structure</p>
                </div>
              ) : (
                <>
                  {/* Document Outline Tree */}
                  <div className="p-5 bg-white border rounded-xl" style={{ borderColor: '#E5E7EB' }}>
                    <h3 className="text-sm font-semibold mb-4 flex items-center gap-2 text-gray-900">
                      <List className="w-4 h-4" style={{ color: accentColor }} />
                      Document Outline
                      <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: `${accentColor}20`, color: accentColor }}>
                        {outline.length} sections
                      </span>
                    </h3>
                    <div className="space-y-1">
                      {outline.map((item, idx) => (
                        <div
                          key={item.id}
                          className="group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                          style={{ paddingLeft: `${12 + (item.level - 1) * 16}px` }}
                        >
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{
                              background: item.level === 1 ? accentColor :
                                         item.level === 2 ? '#10B981' :
                                         item.level === 3 ? '#F59E0B' : '#6B7280'
                            }}
                          />
                          <span
                            className="flex-1 text-sm"
                            style={{
                              fontWeight: item.level === 1 ? 600 : item.level === 2 ? 500 : 400,
                              color: item.level === 1 ? '#1F2937' : '#4B5563'
                            }}
                          >
                            {item.title}
                          </span>
                          <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            Line {item.lineNumber}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Structure Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-white border rounded-xl text-center" style={{ borderColor: '#E5E7EB' }}>
                      <div className="text-2xl font-bold" style={{ color: accentColor }}>
                        {outline.filter(i => i.level === 1).length}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Main Sections</div>
                    </div>
                    <div className="p-4 bg-white border rounded-xl text-center" style={{ borderColor: '#E5E7EB' }}>
                      <div className="text-2xl font-bold" style={{ color: '#10B981' }}>
                        {outline.filter(i => i.level === 2).length}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Sub Sections</div>
                    </div>
                    <div className="p-4 bg-white border rounded-xl text-center" style={{ borderColor: '#E5E7EB' }}>
                      <div className="text-2xl font-bold" style={{ color: '#F59E0B' }}>
                        {Math.max(...outline.map(i => i.level))}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Max Depth</div>
                    </div>
                  </div>

                  {/* Structure Summary */}
                  <div
                    className="p-5 rounded-xl border"
                    style={{
                      background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.08) 0%, rgba(99, 102, 241, 0.04) 100%)',
                      borderColor: 'rgba(124, 133, 237, 0.2)'
                    }}
                  >
                    <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: accentColor }}>
                      <Sparkles className="w-4 h-4" />
                      Structure Analysis
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        Document has <strong>{outline.length}</strong> identifiable sections
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        {outline.filter(i => i.level === 1).length > 0
                          ? `Main topic: "${outline.find(i => i.level === 1)?.title}"`
                          : 'No main headings found'}
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        Structure depth: {Math.max(...outline.map(i => i.level))} levels
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </>
          )}

          {/* Graph Tab Content */}
          {activeTab === 'graph' && (
            <>
              {!graph ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <Network className="w-16 h-16 mb-4 opacity-30" />
                  <p className="text-sm font-medium">No graph generated yet</p>
                  <p className="text-xs mt-1">Add content and click Generate Structure</p>
                </div>
              ) : (
                <>
                  {/* Selected Node Detail */}
                  {selectedNode && (
                    <div className="p-5 bg-white border rounded-xl" style={{ borderColor: '#E5E7EB' }}>
                      {(() => {
                        const node = graph.nodes.find(n => n.id === selectedNode);
                        if (!node) return null;
                        return (
                          <>
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                                  style={{
                                    background: node.type === 'document' ? '#60A5FA20' :
                                               node.type === 'section' ? '#34D39920' : '#A78BFA20'
                                  }}
                                >
                                  <FileText
                                    className="w-5 h-5"
                                    style={{
                                      color: node.type === 'document' ? '#60A5FA' :
                                             node.type === 'section' ? '#34D399' : '#A78BFA'
                                    }}
                                  />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-gray-900">{node.title}</h3>
                                  <span className="text-xs text-gray-500 capitalize">{node.type}</span>
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedNode(null)}
                                className="p-1.5 rounded-lg hover:bg-gray-100"
                              >
                                <X className="w-4 h-4 text-gray-400" />
                              </button>
                            </div>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {node.tags.map(tag => (
                                <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            {node.links.length > 0 && (
                              <div className="flex items-center gap-2 text-sm text-gray-500">
                                <LinkIcon className="w-4 h-4" />
                                <span>Links to: {node.links.map(l => graph.nodes.find(n => n.id === l)?.title).join(', ')}</span>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  )}

                  {/* Visual Graph Representation */}
                  <div className="p-5 bg-white border rounded-xl" style={{ borderColor: '#E5E7EB' }}>
                    <h3 className="text-sm font-semibold mb-4 flex items-center gap-2 text-gray-900">
                      <GitBranch className="w-4 h-4" style={{ color: accentColor }} />
                      Relationship Graph
                      <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: `${accentColor}20`, color: accentColor }}>
                        {graph.nodes.length} nodes
                      </span>
                    </h3>
                    {/* Simple Graph Visualization */}
                    <div className="relative h-64 bg-gray-50 rounded-lg overflow-hidden">
                      <svg className="w-full h-full">
                        {/* Draw edges */}
                        {graph.edges.map((edge, idx) => {
                          const fromIdx = graph.nodes.findIndex(n => n.id === edge.from);
                          const toIdx = graph.nodes.findIndex(n => n.id === edge.to);
                          const fromX = 100 + (fromIdx % 3) * 150;
                          const fromY = 60 + Math.floor(fromIdx / 3) * 80;
                          const toX = 100 + (toIdx % 3) * 150;
                          const toY = 60 + Math.floor(toIdx / 3) * 80;
                          return (
                            <line
                              key={idx}
                              x1={fromX}
                              y1={fromY}
                              x2={toX}
                              y2={toY}
                              stroke={edge.type === 'references' ? '#60A5FA' : edge.type === 'depends-on' ? '#F59E0B' : '#10B981'}
                              strokeWidth="2"
                              strokeDasharray={edge.type === 'related' ? '4,4' : 'none'}
                              opacity="0.5"
                            />
                          );
                        })}
                        {/* Draw nodes */}
                        {graph.nodes.map((node, idx) => {
                          const x = 100 + (idx % 3) * 150;
                          const y = 60 + Math.floor(idx / 3) * 80;
                          const color = node.type === 'document' ? '#60A5FA' :
                                       node.type === 'section' ? '#34D399' : '#A78BFA';
                          return (
                            <g
                              key={node.id}
                              onClick={() => setSelectedNode(node.id)}
                              style={{ cursor: 'pointer' }}
                            >
                              <circle
                                cx={x}
                                cy={y}
                                r={selectedNode === node.id ? 28 : 24}
                                fill={`${color}20`}
                                stroke={color}
                                strokeWidth={selectedNode === node.id ? 3 : 2}
                              />
                              <text
                                x={x}
                                y={y + 4}
                                textAnchor="middle"
                                fontSize="10"
                                fontWeight="500"
                                fill="#374151"
                              >
                                {node.title.length > 12 ? node.title.slice(0, 12) + '...' : node.title}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </div>

                  {/* Tag Clusters */}
                  <div className="p-5 bg-white border rounded-xl" style={{ borderColor: '#E5E7EB' }}>
                    <h3 className="text-sm font-semibold mb-3 flex items-center gap-2 text-gray-900">
                      <Tag className="w-4 h-4" style={{ color: accentColor }} />
                      Tag Classification
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {graph.clusters.map(cluster => (
                        <div
                          key={cluster.tag}
                          className="px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-transform hover:scale-105"
                          style={{
                            backgroundColor: `${cluster.color}18`,
                            color: cluster.color,
                            border: `1.5px solid ${cluster.color}40`,
                          }}
                        >
                          {cluster.tag} <span className="opacity-60">({cluster.count})</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Relationships */}
                  <div className="p-5 bg-white border rounded-xl" style={{ borderColor: '#E5E7EB' }}>
                    <h3 className="text-sm font-semibold mb-3 flex items-center gap-2 text-gray-900">
                      <LinkIcon className="w-4 h-4" style={{ color: accentColor }} />
                      Relationships ({graph.edges.length})
                    </h3>
                    <div className="space-y-2">
                      {graph.edges.map((edge, idx) => {
                        const fromNode = graph.nodes.find(n => n.id === edge.from);
                        const toNode = graph.nodes.find(n => n.id === edge.to);
                        return (
                          <div key={idx} className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg text-sm">
                            <span className="font-medium text-gray-700">{fromNode?.title}</span>
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                              edge.type === 'references' ? 'bg-blue-100 text-blue-600' :
                              edge.type === 'depends-on' ? 'bg-amber-100 text-amber-600' :
                              'bg-green-100 text-green-600'
                            }`}>
                              {edge.type}
                            </span>
                            <span className="font-medium text-gray-700">{toNode?.title}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div
                    className="p-5 rounded-xl border"
                    style={{
                      background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.08) 0%, rgba(99, 102, 241, 0.04) 100%)',
                      borderColor: 'rgba(124, 133, 237, 0.2)'
                    }}
                  >
                    <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: accentColor }}>
                      <Sparkles className="w-4 h-4" />
                      AI Insights
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        Documentation focuses on <strong>AI Features</strong> and <strong>Collaboration</strong>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        Found {graph.edges.length} document cross-references
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        #{graph.clusters[0].tag} is the core theme with highest coverage
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
    </div>
    </div>
  );
}
