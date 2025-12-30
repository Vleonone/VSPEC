import { Award, CheckCircle, XCircle, Clock } from 'lucide-react';

interface QualityMetric {
  id: string;
  name: string;
  score: number;
  weight: number;
  status: 'pass' | 'fail' | 'pending';
}

export function QualityAcceptanceDemo() {
  // Mock quality metrics
  const metrics: QualityMetric[] = [
    {
      id: '1',
      name: 'Completeness',
      score: 95,
      weight: 30,
      status: 'pass'
    },
    {
      id: '2',
      name: 'Accuracy',
      score: 88,
      weight: 25,
      status: 'pass'
    },
    {
      id: '3',
      name: 'Clarity',
      score: 72,
      weight: 20,
      status: 'fail'
    },
    {
      id: '4',
      name: 'Consistency',
      score: 91,
      weight: 15,
      status: 'pass'
    },
    {
      id: '5',
      name: 'Technical Depth',
      score: 0,
      weight: 10,
      status: 'pending'
    }
  ];

  // Calculate weighted score
  const totalWeight = metrics.reduce((sum, m) => sum + m.weight, 0);
  const weightedScore = Math.round(
    metrics.filter(m => m.status !== 'pending').reduce((sum, m) => sum + (m.score * m.weight / 100), 0) / (totalWeight / 100)
  );

  const passedCount = metrics.filter(m => m.status === 'pass').length;
  const failedCount = metrics.filter(m => m.status === 'fail').length;
  const pendingCount = metrics.filter(m => m.status === 'pending').length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-4 h-4 text-green-500" strokeWidth={2} />;
      case 'fail':
        return <XCircle className="w-4 h-4 text-red-500" strokeWidth={2} />;
      case 'pending':
        return <Clock className="w-4 h-4 text-gray-400" strokeWidth={2} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass':
        return 'text-green-600 bg-green-50';
      case 'fail':
        return 'text-red-600 bg-red-50';
      case 'pending':
        return 'text-gray-600 bg-gray-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getBarColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Award className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          <h3 
            className="text-lg font-bold text-gray-900"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
          >
            Quality Acceptance
          </h3>
        </div>
      </div>

      {/* Overall score card */}
      <div className="mb-6 p-5 bg-gradient-to-br from-[#6C63FF]/5 to-white border border-[#6C63FF]/20 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              Overall Quality Score
            </p>
            <div className="flex items-baseline gap-2">
              <p 
                className={`text-5xl font-bold ${getScoreColor(weightedScore)}`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {weightedScore}
              </p>
              <p className="text-xl text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                / 100
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Acceptance Status
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span 
                className="text-sm font-semibold text-green-700"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Approved
              </span>
            </div>
          </div>
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-2 bg-green-50 rounded-lg text-center">
            <p className="text-xs text-green-600 mb-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>Passed</p>
            <p className="text-lg font-bold text-green-700" style={{ fontFamily: 'Inter, sans-serif' }}>{passedCount}</p>
          </div>
          <div className="p-2 bg-red-50 rounded-lg text-center">
            <p className="text-xs text-red-600 mb-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>Failed</p>
            <p className="text-lg font-bold text-red-700" style={{ fontFamily: 'Inter, sans-serif' }}>{failedCount}</p>
          </div>
          <div className="p-2 bg-gray-50 rounded-lg text-center">
            <p className="text-xs text-gray-600 mb-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>Pending</p>
            <p className="text-lg font-bold text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>{pendingCount}</p>
          </div>
        </div>
      </div>

      {/* Metrics breakdown */}
      <div className="flex-1 overflow-y-auto">
        <p 
          className="text-xs text-gray-500 uppercase tracking-wide mb-3"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
        >
          Quality Metrics
        </p>
        <div className="space-y-3">
          {metrics.map((metric) => (
            <div 
              key={metric.id}
              className="p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getStatusIcon(metric.status)}
                  <span 
                    className="text-sm font-medium text-gray-900"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {metric.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span 
                    className="text-xs text-gray-500"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Weight: {metric.weight}%
                  </span>
                  {metric.status !== 'pending' && (
                    <span 
                      className={`text-sm font-bold ${getScoreColor(metric.score)}`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {metric.score}
                    </span>
                  )}
                  {metric.status === 'pending' && (
                    <span 
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Analyzing...
                    </span>
                  )}
                </div>
              </div>
              
              {metric.status !== 'pending' && (
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getBarColor(metric.score)} transition-all duration-500`}
                    style={{ width: `${metric.score}%` }}
                  ></div>
                </div>
              )}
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
