import { FolderTree, Zap, ChevronRight } from 'lucide-react';

interface StructureNode {
  id: string;
  title: string;
  level: number;
  children?: StructureNode[];
}

export function StructureAnalysisDemo() {
  // Mock document structure data
  const documentStructure: StructureNode[] = [
    {
      id: '1',
      title: 'Introduction',
      level: 1,
      children: [
        { id: '1.1', title: 'Overview', level: 2 },
        { id: '1.2', title: 'Key Objectives', level: 2 }
      ]
    },
    {
      id: '2',
      title: 'Architecture',
      level: 1,
      children: [
        { 
          id: '2.1', 
          title: 'System Design', 
          level: 2,
          children: [
            { id: '2.1.1', title: 'Core Components', level: 3 },
            { id: '2.1.2', title: 'Data Flow', level: 3 }
          ]
        },
        { id: '2.2', title: 'Security Model', level: 2 }
      ]
    },
    {
      id: '3',
      title: 'Implementation',
      level: 1,
      children: [
        { id: '3.1', title: 'Setup Guide', level: 2 },
        { id: '3.2', title: 'Best Practices', level: 2 }
      ]
    }
  ];

  const renderNode = (node: StructureNode, index: number) => {
    const indentClass = node.level === 1 ? 'ml-0' : node.level === 2 ? 'ml-6' : 'ml-12';
    const dotSize = node.level === 1 ? 'w-2 h-2' : node.level === 2 ? 'w-1.5 h-1.5' : 'w-1 h-1';
    const textSize = node.level === 1 ? 'text-sm font-semibold' : node.level === 2 ? 'text-xs font-medium' : 'text-xs';
    const textColor = node.level === 1 ? 'text-gray-900' : node.level === 2 ? 'text-gray-700' : 'text-gray-600';

    return (
      <div key={node.id}>
        <div className={`flex items-center gap-2 py-2 ${indentClass} group hover:bg-gray-50 rounded transition-colors cursor-pointer`}>
          <div className={`${dotSize} rounded-full bg-gray-400 group-hover:bg-[#7C85ED] transition-colors`}></div>
          <span 
            className={`${textSize} ${textColor} group-hover:text-gray-900 transition-colors`}
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {node.title}
          </span>
          {node.children && (
            <ChevronRight className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
        {node.children && (
          <div>
            {node.children.map((child, idx) => renderNode(child, idx))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FolderTree className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          <h3 
            className="text-lg font-bold text-gray-900"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
          >
            Structure Analysis
          </h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full">
          <Zap className="w-3 h-3 text-green-600" />
          <span 
            className="text-xs text-green-700 font-medium"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Auto-generated
          </span>
        </div>
      </div>

      {/* Document info */}
      <div className="mb-4 pb-4 border-b border-gray-200">
        <p 
          className="text-xs text-gray-500 mb-1"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Document analyzed
        </p>
        <p 
          className="text-sm text-gray-900 font-medium"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          API Documentation v2.1
        </p>
      </div>

      {/* Structure tree */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          {documentStructure.map((node, index) => renderNode(node, index))}
        </div>
      </div>

      {/* Stats footer */}
      <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>Sections</p>
          <p className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>3</p>
        </div>
        <div>
          <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>Subsections</p>
          <p className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>7</p>
        </div>
        <div>
          <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>Depth</p>
          <p className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>3 levels</p>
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