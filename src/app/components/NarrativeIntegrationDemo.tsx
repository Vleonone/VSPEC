import { GitBranch, TrendingUp, AlertTriangle } from 'lucide-react';

interface NarrativeSegment {
  id: string;
  section: string;
  coherenceScore: number;
  status: 'excellent' | 'good' | 'needs-improvement';
}

export function NarrativeIntegrationDemo() {
  // Mock narrative analysis data
  const segments: NarrativeSegment[] = [
    {
      id: '1',
      section: 'Introduction → Architecture',
      coherenceScore: 92,
      status: 'excellent'
    },
    {
      id: '2',
      section: 'Architecture → Implementation',
      coherenceScore: 78,
      status: 'good'
    },
    {
      id: '3',
      section: 'Implementation → Testing',
      coherenceScore: 65,
      status: 'needs-improvement'
    },
    {
      id: '4',
      section: 'Testing → Deployment',
      coherenceScore: 88,
      status: 'excellent'
    }
  ];

  const overallScore = Math.round(
    segments.reduce((sum, seg) => sum + seg.coherenceScore, 0) / segments.length
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'good':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'needs-improvement':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'Excellent';
      case 'good':
        return 'Good';
      case 'needs-improvement':
        return 'Review needed';
      default:
        return 'Unknown';
    }
  };

  const getBarColor = (score: number) => {
    if (score >= 85) return 'bg-green-500';
    if (score >= 70) return 'bg-blue-500';
    return 'bg-amber-500';
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <GitBranch className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          <h3 
            className="text-lg font-bold text-gray-900"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
          >
            Narrative Integration
          </h3>
        </div>
      </div>

      {/* Overall score */}
      <div className="mb-6 p-5 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            Overall Coherence
          </p>
          <TrendingUp className="w-4 h-4 text-green-600" />
        </div>
        <div className="flex items-baseline gap-2 mb-2">
          <p className="text-4xl font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
            {overallScore}
          </p>
          <p className="text-lg text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
            / 100
          </p>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full ${getBarColor(overallScore)} transition-all duration-500`}
            style={{ width: `${overallScore}%` }}
          ></div>
        </div>
      </div>

      {/* Segment analysis */}
      <div className="flex-1 overflow-y-auto">
        <p 
          className="text-xs text-gray-500 uppercase tracking-wide mb-3"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
        >
          Section Transitions
        </p>
        <div className="space-y-3">
          {segments.map((segment) => (
            <div 
              key={segment.id}
              className="p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <p 
                  className="text-sm text-gray-900 font-medium flex-1"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {segment.section}
                </p>
                <span 
                  className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(segment.status)}`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {getStatusLabel(segment.status)}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getBarColor(segment.coherenceScore)} transition-all duration-500`}
                    style={{ width: `${segment.coherenceScore}%` }}
                  ></div>
                </div>
                <span 
                  className="text-sm font-bold text-gray-900 min-w-[2.5rem] text-right"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {segment.coherenceScore}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <p 
            className="text-xs font-medium text-amber-900 mb-1"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Improvement Suggestion
          </p>
          <p 
            className="text-xs text-amber-700"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Consider adding transitional content between Implementation and Testing sections
          </p>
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
