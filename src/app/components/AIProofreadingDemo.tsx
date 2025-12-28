import { AlertCircle, CheckCircle, Info, Sparkles } from 'lucide-react';

interface ProofreadingIssue {
  id: string;
  type: 'error' | 'warning' | 'suggestion';
  category: string;
  message: string;
  location: string;
}

export function AIProofreadingDemo() {
  // Mock proofreading issues
  const issues: ProofreadingIssue[] = [
    {
      id: '1',
      type: 'error',
      category: 'Grammar',
      message: 'Subject-verb agreement: "The data are" should be "The data is"',
      location: 'Section 2.1, Paragraph 3'
    },
    {
      id: '2',
      type: 'warning',
      category: 'Consistency',
      message: 'Term inconsistency: "API" vs "api" - standardize capitalization',
      location: 'Multiple sections'
    },
    {
      id: '3',
      type: 'suggestion',
      category: 'Clarity',
      message: 'Consider simplifying: "utilize" → "use" for better readability',
      location: 'Section 1.2, Paragraph 1'
    },
    {
      id: '4',
      type: 'warning',
      category: 'Technical',
      message: 'Outdated API version referenced (v1.8), current is v2.1',
      location: 'Section 3.4'
    },
    {
      id: '5',
      type: 'suggestion',
      category: 'Style',
      message: 'Passive voice detected - consider active voice for clarity',
      location: 'Section 2.3, Paragraph 2'
    }
  ];

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" strokeWidth={2} />;
      case 'warning':
        return <Info className="w-4 h-4 text-amber-500" strokeWidth={2} />;
      case 'suggestion':
        return <CheckCircle className="w-4 h-4 text-blue-500" strokeWidth={2} />;
      default:
        return <Info className="w-4 h-4 text-gray-400" strokeWidth={2} />;
    }
  };

  const getIssueBgColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'bg-red-50 border-red-200 hover:bg-red-100';
      case 'warning':
        return 'bg-amber-50 border-amber-200 hover:bg-amber-100';
      case 'suggestion':
        return 'bg-blue-50 border-blue-200 hover:bg-blue-100';
      default:
        return 'bg-gray-50 border-gray-200 hover:bg-gray-100';
    }
  };

  const stats = {
    errors: issues.filter(i => i.type === 'error').length,
    warnings: issues.filter(i => i.type === 'warning').length,
    suggestions: issues.filter(i => i.type === 'suggestion').length
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          <h3 
            className="text-lg font-bold text-gray-900"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
          >
            AI Proofreading
          </h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          <span 
            className="text-xs text-purple-700 font-medium"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Analyzing
          </span>
        </div>
      </div>

      {/* Stats summary */}
      <div className="mb-4 grid grid-cols-3 gap-3">
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-xs text-red-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Errors</p>
          <p className="text-2xl font-bold text-red-700" style={{ fontFamily: 'Inter, sans-serif' }}>{stats.errors}</p>
        </div>
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-xs text-amber-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Warnings</p>
          <p className="text-2xl font-bold text-amber-700" style={{ fontFamily: 'Inter, sans-serif' }}>{stats.warnings}</p>
        </div>
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-xs text-blue-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Suggestions</p>
          <p className="text-2xl font-bold text-blue-700" style={{ fontFamily: 'Inter, sans-serif' }}>{stats.suggestions}</p>
        </div>
      </div>

      {/* Issues list */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-2">
          {issues.map((issue) => (
            <div 
              key={issue.id}
              className={`p-3 border rounded-lg transition-all cursor-pointer ${getIssueBgColor(issue.type)}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {getIssueIcon(issue.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span 
                      className="text-xs font-semibold text-gray-700 uppercase tracking-wide"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {issue.category}
                    </span>
                  </div>
                  <p 
                    className="text-xs text-gray-900 mb-1"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {issue.message}
                  </p>
                  <p 
                    className="text-xs text-gray-500"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                  >
                    📍 {issue.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DEMO label */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p 
          className="text-xs text-gray-400 text-center"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          DEMO • Read-only preview
        </p>
      </div>
    </div>
  );
}
