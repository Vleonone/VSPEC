import { X, BarChart3, LineChart, PieChart, Activity, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

interface ChartInsertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (chartType: string, chartData: any) => void;
}

interface ChartTemplate {
  id: string;
  name: string;
  icon: any;
  description: string;
  preview: string;
}

export function ChartInsertModal({ isOpen, onClose, onInsert }: ChartInsertModalProps) {
  if (!isOpen) return null;

  const chartTemplates: ChartTemplate[] = [
    {
      id: 'bar',
      name: 'Bar Chart',
      icon: BarChart3,
      description: 'Compare values across categories',
      preview: 'https://via.placeholder.com/300x200/7C85ED/FFFFFF?text=Bar+Chart'
    },
    {
      id: 'line',
      name: 'Line Chart',
      icon: LineChart,
      description: 'Show trends over time',
      preview: 'https://via.placeholder.com/300x200/7C85ED/FFFFFF?text=Line+Chart'
    },
    {
      id: 'pie',
      name: 'Pie Chart',
      icon: PieChart,
      description: 'Display proportions and percentages',
      preview: 'https://via.placeholder.com/300x200/7C85ED/FFFFFF?text=Pie+Chart'
    },
    {
      id: 'area',
      name: 'Area Chart',
      icon: Activity,
      description: 'Visualize cumulative data',
      preview: 'https://via.placeholder.com/300x200/7C85ED/FFFFFF?text=Area+Chart'
    },
    {
      id: 'scatter',
      name: 'Scatter Plot',
      icon: TrendingUp,
      description: 'Show correlation between variables',
      preview: 'https://via.placeholder.com/300x200/7C85ED/FFFFFF?text=Scatter+Plot'
    }
  ];

  const handleInsertChart = (chartType: string) => {
    // Mock chart data based on type
    const chartData = {
      type: chartType,
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        values: [65, 59, 80, 81, 56]
      },
      options: {
        title: 'Sample Chart',
        colors: ['#6C63FF']
      }
    };
    
    onInsert(chartType, chartData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
              Insert Chart
            </h2>
            <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              Choose a chart type to visualize your data
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chartTemplates.map((template) => {
              const Icon = template.icon;
              return (
                <button
                  key={template.id}
                  onClick={() => handleInsertChart(template.id)}
                  className="group p-5 border-2 border-gray-200 rounded-xl hover:border-[#6C63FF] hover:bg-[#6C63FF]/5 transition-all text-left"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 bg-[#6C63FF]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#6C63FF]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#6C63FF]" />
                  </div>

                  {/* Info */}
                  <h3 className="text-sm font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {template.name}
                  </h3>
                  <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {template.description}
                  </p>

                  {/* Preview indicator */}
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <span className="text-xs text-[#6C63FF] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Click to insert →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Info box */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-xs text-blue-900" style={{ fontFamily: 'Inter, sans-serif' }}>
              <strong>Note:</strong> After inserting a chart, you can customize the data and styling in the chart editor. 
              Charts are rendered using Recharts library for optimal performance.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2 flex-shrink-0">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
