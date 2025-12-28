import { TriangleAlert, FileQuestion, GitMerge } from 'lucide-react';

interface ConflictItem {
  id: string;
  title: string;
  type: 'duplicate' | 'conflict' | 'pii';
  confidence: number;
  timestamp: string;
}

interface GovernanceQueueProps {
  conflicts: ConflictItem[];
}

export function GovernanceQueue({ conflicts }: GovernanceQueueProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'duplicate': return <GitMerge className="w-4 h-4" />;
      case 'conflict': return <TriangleAlert className="w-4 h-4" />;
      case 'pii': return <FileQuestion className="w-4 h-4" />;
      default: return <TriangleAlert className="w-4 h-4" />;
    }
  };

  // Gray base, blue-violet warning for low confidence
  const getStatusColor = (confidence: number) => {
    if (confidence >= 95) return '#4B5563';  // gray-600 - High confidence (stable)
    if (confidence >= 80) return '#6B7280';  // gray-500 - Medium confidence
    return '#7C85ED'; // Blue-Violet - Low confidence (needs attention)
  };

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900" style={{ fontWeight: 600 }}>
          Governance Queue
        </h3>
        <span 
          className="px-2 py-1 text-xs font-medium rounded-full"
          style={{
            backgroundColor: conflicts.some(c => c.confidence < 80) ? '#7C85ED' : '#111827',
            color: '#FFFFFF',
            fontWeight: 600
          }}
        >
          {conflicts.length}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
        {conflicts.map((conflict) => (
          <div 
            key={conflict.id}
            className="p-3 bg-white border rounded-lg transition-all duration-200 cursor-pointer hover:shadow-md"
            style={{ 
              borderColor: getStatusColor(conflict.confidence),
              borderWidth: conflict.confidence < 80 ? '2px' : '1px'
            }}
          >
            <div className="flex items-start gap-3">
              <div style={{ color: getStatusColor(conflict.confidence) }}>
                {getIcon(conflict.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-gray-900 truncate mb-1" style={{ fontWeight: 500 }}>
                  {conflict.title}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="uppercase font-medium">{conflict.type}</span>
                  <span>•</span>
                  <span 
                    style={{ 
                      color: conflict.confidence < 80 ? '#7C85ED' : 'inherit',
                      fontWeight: conflict.confidence < 80 ? 600 : 400
                    }}
                  >
                    Confidence: {conflict.confidence}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button 
        className="mt-4 w-full py-2.5 text-sm font-medium rounded-lg transition-all"
        style={{ 
          fontFamily: 'Inter, sans-serif', 
          fontWeight: 600,
          backgroundColor: conflicts.some(c => c.confidence < 80) ? '#7C85ED' : '#111827',
          color: '#FFFFFF'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.9';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1';
        }}
      >
        Review All ({conflicts.length})
      </button>
    </div>
  );
}