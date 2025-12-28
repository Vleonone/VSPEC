/**
 * AI Document Processor - Core Narrative Organization Engine
 * Features: Deduplication + Structuring + Quality Fixes
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Sparkles, CheckCircle, AlertCircle, Loader2, ArrowLeft, Home, Crown, X } from 'lucide-react';
import VspecLogoWithWordmark from './VspecLogoWithWordmark';
import { preflightCheck } from '../ai/AIStrategy';
import { useSubscription } from '../hooks/useSubscription';

interface ProcessResult {
  status: 'processing' | 'success' | 'error';
  original: DocumentInput[];
  merged?: MergedDocument;
  issues?: Issue[];
  suggestions?: Suggestion[];
}

interface DocumentInput {
  id: string;
  title: string;
  content: string;
  metadata?: Record<string, any>;
}

interface MergedDocument {
  title: string;
  outline: OutlineNode[];
  content: string;
  removedDuplicates: number;
  fixedIssues: number;
}

interface OutlineNode {
  level: number;
  title: string;
  id: string;
  children?: OutlineNode[];
}

interface Issue {
  type: 'duplicate' | 'contradiction' | 'broken-link' | 'inconsistent-term';
  severity: 'high' | 'medium' | 'low';
  location: string;
  description: string;
  suggestion: string;
}

interface Suggestion {
  type: 'merge' | 'reorder' | 'split' | 'rename';
  target: string;
  reason: string;
}

export default function AIDocumentProcessor() {
  const [documents, setDocuments] = useState<DocumentInput[]>([]);
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState('');
  const [preflightWarning, setPreflightWarning] = useState<string | null>(null);

  // Subscription hook for tier-based limits
  const { tier, canUseAI, incrementUsage } = useSubscription();

  const handleProcess = async () => {
    // Step 1: Check usage limits
    const usageCheck = canUseAI();
    if (!usageCheck.allowed) {
      setUpgradeReason('daily_limit');
      setShowUpgradeModal(true);
      return;
    }

    // Step 2: Combine all document content for preflight check
    const totalContent = documents.map(d => d.content).join('\n\n');
    const userTier = tier === 'demo' ? 'personal' : tier as 'personal' | 'pro' | 'team';
    const preflight = preflightCheck(totalContent, userTier, 'analyze');

    // Handle rejected documents
    if (!preflight.canProcess) {
      setUpgradeReason('document_too_large');
      setShowUpgradeModal(true);
      return;
    }

    // Show warning for chunked processing
    if (preflight.strategy === 'chunked' && preflight.warningMessage) {
      setPreflightWarning(preflight.warningMessage);
    }

    setIsProcessing(true);
    setResult({ status: 'processing', original: documents });

    // Increment usage counter
    incrementUsage();

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock result
    const mockResult: ProcessResult = {
      status: 'success',
      original: documents,
      merged: {
        title: 'Merged Document',
        outline: [
          { level: 1, title: 'Product Overview', id: '1' },
          { level: 2, title: 'Core Features', id: '1.1' },
          { level: 3, title: 'AI Document Review', id: '1.1.1' },
          { level: 3, title: 'Collaborative Editing', id: '1.1.2' },
          { level: 2, title: 'Technical Architecture', id: '1.2' },
          { level: 1, title: 'API Reference', id: '2' },
        ],
        content: 'Merged content...',
        removedDuplicates: 12,
        fixedIssues: 8,
      },
      issues: [
        {
          type: 'duplicate',
          severity: 'high',
          location: 'doc1.md:45 & doc3.md:12',
          description: 'Duplicate paragraph found: "VSPEC is a..."',
          suggestion: 'Keep doc1 version, remove doc3 duplicate',
        },
        {
          type: 'contradiction',
          severity: 'medium',
          location: 'doc2.md:89',
          description: 'Contradicting info: "Supports 10 formats" vs "Supports 5 formats"',
          suggestion: 'Unify to latest version description',
        },
      ],
      suggestions: [
        {
          type: 'merge',
          target: 'doc1 + doc4',
          reason: 'High content overlap (78%), recommend merging',
        },
      ],
    };

    setResult(mockResult);
    setIsProcessing(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newDocs: DocumentInput[] = files.map((file, idx) => ({
      id: `doc-${idx}`,
      title: file.name,
      content: '', // Need to read actual file content
    }));
    setDocuments(prev => [...prev, ...newDocs]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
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

    <div className="p-6 max-w-6xl mx-auto">
      {/* Upload Area */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
          AI Document Processor
        </h2>
        <div
          className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#7C85ED] transition-colors cursor-pointer"
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 mb-2">Drag documents or click to upload</p>
          <p className="text-sm text-gray-400">Supports .md, .txt, .docx</p>
          <input
            id="file-input"
            type="file"
            multiple
            accept=".md,.txt,.docx"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>
      </div>

      {/* Document List */}
      {documents.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Uploaded Documents ({documents.length})</h3>
          <div className="space-y-2">
            {documents.map(doc => (
              <div
                key={doc.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <FileText className="w-5 h-5 text-gray-400" />
                <span className="flex-1 text-sm">{doc.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Process Button */}
      {documents.length > 0 && !result && (
        <button
          onClick={handleProcess}
          disabled={isProcessing}
          className="w-full py-3 px-6 bg-[#7C85ED] text-white rounded-lg font-medium hover:bg-[#6B70E0] transition-colors disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 inline mr-2 animate-spin" />
              AI Processing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 inline mr-2" />
              Start AI Processing
            </>
          )}
        </button>
      )}

      {/* Results */}
      {result?.status === 'success' && result.merged && (
        <div className="mt-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
              <div className="text-2xl font-bold text-green-600">
                {result.merged.removedDuplicates}
              </div>
              <div className="text-sm text-gray-600">Duplicates Removed</div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <CheckCircle className="w-8 h-8 text-blue-600 mb-2" />
              <div className="text-2xl font-bold text-blue-600">
                {result.merged.fixedIssues}
              </div>
              <div className="text-sm text-gray-600">Issues Fixed</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <FileText className="w-8 h-8 text-purple-600 mb-2" />
              <div className="text-2xl font-bold text-purple-600">
                {result.merged.outline.length}
              </div>
              <div className="text-sm text-gray-600">Structure Sections</div>
            </div>
          </div>

          {/* Document Outline */}
          <div className="p-6 bg-white border rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Merged Structure
            </h3>
            <div className="space-y-1">
              {result.merged.outline.map(node => (
                <div
                  key={node.id}
                  style={{ paddingLeft: `${(node.level - 1) * 20}px` }}
                  className="text-sm py-1 hover:bg-gray-50 rounded"
                >
                  <span className="text-gray-400 mr-2">{node.id}</span>
                  <span>{node.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Issues Found */}
          {result.issues && result.issues.length > 0 && (
            <div className="p-6 bg-white border rounded-xl">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Issues Found ({result.issues.length})
              </h3>
              <div className="space-y-3">
                {result.issues.map((issue, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-orange-50 border border-orange-200 rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        issue.severity === 'high' ? 'bg-red-100 text-red-700' :
                        issue.severity === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {issue.severity}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm mb-1">{issue.description}</div>
                        <div className="text-xs text-gray-500 mb-2">{issue.location}</div>
                        <div className="text-sm text-green-700 bg-green-50 p-2 rounded">
                          💡 {issue.suggestion}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Preflight Warning */}
      {preflightWarning && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm p-4 bg-amber-50 border border-amber-200 rounded-lg shadow-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-800">Processing Notice</p>
              <p className="text-sm text-amber-700 mt-1">{preflightWarning}</p>
            </div>
            <button
              onClick={() => setPreflightWarning(null)}
              className="text-amber-600 hover:text-amber-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Crown className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Upgrade to PRO</h3>
                  <p className="text-sm text-gray-500">Unlock unlimited AI capabilities</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {upgradeReason === 'document_too_large' && (
                  <p className="text-sm text-gray-600">
                    Your documents exceed the current tier limit. PRO users can process documents up to 4x larger.
                  </p>
                )}
                {upgradeReason === 'daily_limit' && (
                  <p className="text-sm text-gray-600">
                    You've reached your daily AI processing limit. PRO users enjoy unlimited processing.
                  </p>
                )}

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs font-medium text-gray-700 mb-2">PRO Benefits:</p>
                  <ul className="space-y-1.5">
                    <li className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Unlimited AI processing
                    </li>
                    <li className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Process 4x larger documents
                    </li>
                    <li className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Batch processing support
                    </li>
                    <li className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Priority queue
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Maybe Later
                </button>
                <Link
                  to="/pricing"
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-center text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Upgrade Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
