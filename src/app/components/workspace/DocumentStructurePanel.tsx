/**
 * DocumentStructurePanel - Real-time document structure visualization
 * Displays document headings as an interactive diagram with resize and edit capabilities
 */

import React, { useMemo, useCallback, useEffect, useState, useRef } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  BackgroundVariant,
  MarkerType,
  Panel,
  addEdge,
  type Node,
  type Edge,
  type NodeTypes,
  type Connection,
  type OnConnect,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {
  Maximize2,
  Minimize2,
  X,
  GitBranch,
  Plus,
  Edit3,
  Trash2,
  Link,
  GripVertical,
  RotateCcw,
  Download,
  ZoomIn,
  ZoomOut,
  Move
} from 'lucide-react';

// Enhanced node component with edit/delete actions
const StructureDocumentNode = ({ data, selected, id }: { data: any; selected?: boolean; id: string }) => {
  const color = data.color || '#6C63FF';
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: data.isRoot ? color : '#21262D',
        borderRadius: '8px',
        border: `2px solid ${selected ? color : '#30363D'}`,
        padding: '10px 14px',
        minWidth: '140px',
        maxWidth: '220px',
        boxShadow: selected ? `0 0 0 3px ${color}40` : '0 2px 8px rgba(0,0,0,0.2)',
        cursor: 'grab',
        position: 'relative',
        transition: 'all 0.15s ease',
      }}
    >
      {/* Connection handles */}
      <div
        className="react-flow__handle react-flow__handle-top"
        style={{
          position: 'absolute',
          top: '-6px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '12px',
          height: '12px',
          background: color,
          border: '2px solid #21262D',
          borderRadius: '50%',
          opacity: isHovered || selected ? 1 : 0,
          transition: 'opacity 0.15s ease',
        }}
      />
      <div
        className="react-flow__handle react-flow__handle-bottom"
        style={{
          position: 'absolute',
          bottom: '-6px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '12px',
          height: '12px',
          background: color,
          border: '2px solid #21262D',
          borderRadius: '50%',
          opacity: isHovered || selected ? 1 : 0,
          transition: 'opacity 0.15s ease',
        }}
      />

      {/* Node content */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <div style={{
          width: '4px',
          height: '16px',
          background: data.isRoot ? 'white' : color,
          borderRadius: '2px',
          flexShrink: 0,
        }} />
        <span style={{
          fontSize: data.level === 1 ? '14px' : '13px',
          fontWeight: data.level === 1 ? 600 : 500,
          color: data.isRoot ? 'white' : '#E6EDF3',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          flex: 1,
        }}>
          {data.label}
        </span>
      </div>

      {/* Word count and level indicator */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: '6px',
        paddingLeft: '12px',
      }}>
        {data.wordCount > 0 && (
          <span style={{
            fontSize: '11px',
            color: data.isRoot ? 'rgba(255,255,255,0.7)' : '#8B949E',
          }}>
            {data.wordCount} words
          </span>
        )}
        <span style={{
          fontSize: '10px',
          padding: '1px 5px',
          background: data.isRoot ? 'rgba(255,255,255,0.2)' : `${color}30`,
          color: data.isRoot ? 'white' : color,
          borderRadius: '3px',
        }}>
          H{data.level}
        </span>
      </div>

      {/* Hover actions */}
      {(isHovered || selected) && (
        <div style={{
          position: 'absolute',
          top: '-32px',
          right: '0',
          display: 'flex',
          gap: '4px',
          padding: '4px',
          background: '#21262D',
          borderRadius: '6px',
          border: '1px solid #30363D',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              data.onEdit?.(id);
            }}
            style={{
              padding: '4px',
              background: 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: '#8B949E',
              display: 'flex',
              alignItems: 'center',
            }}
            title="Edit section"
          >
            <Edit3 size={12} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              data.onAddChild?.(id);
            }}
            style={{
              padding: '4px',
              background: 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: '#8B949E',
              display: 'flex',
              alignItems: 'center',
            }}
            title="Add sub-section"
          >
            <Plus size={12} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              data.onDelete?.(id);
            }}
            style={{
              padding: '4px',
              background: 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: '#F85149',
              display: 'flex',
              alignItems: 'center',
            }}
            title="Delete section"
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

const nodeTypes: NodeTypes = {
  structure: StructureDocumentNode,
};

// Theme colors
const defaultColors = {
  bgPrimary: '#0D1117',
  bgSecondary: '#161B22',
  borderPrimary: '#30363D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  accent: '#6C63FF',
  success: '#3FB950',
  warning: '#D29922',
  info: '#58A6FF',
};

const levelColors = [defaultColors.accent, defaultColors.success, defaultColors.warning, defaultColors.info, '#A371F7'];

interface DocumentStructurePanelProps {
  content: string;
  documentTitle?: string;
  onClose?: () => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onNodeClick?: (nodeId: string, lineNumber: number) => void;
  onStructureChange?: (newContent: string) => void;
  themeColors?: {
    background?: string;
    surface?: string;
    text?: string;
    textSecondary?: string;
    border?: string;
    accent?: string;
  };
}

// Parse markdown content to extract structure
function parseDocumentStructure(
  content: string,
  title?: string,
  callbacks?: {
    onEdit?: (id: string) => void;
    onAddChild?: (id: string) => void;
    onDelete?: (id: string) => void;
  }
): { nodes: Node[], edges: Edge[], headingMap: Map<string, number> } {
  const lines = content.split('\n');
  const timestamp = Date.now();
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const headingMap = new Map<string, number>();

  // Extract headings with their line indices
  const headings: { level: number; title: string; id: string; lineIndex: number; wordCount: number }[] = [];

  let currentHeadingIndex = -1;
  let wordsSinceLastHeading = 0;

  lines.forEach((line, idx) => {
    const h1Match = line.match(/^#\s+(.+)$/);
    const h2Match = line.match(/^##\s+(.+)$/);
    const h3Match = line.match(/^###\s+(.+)$/);
    const h4Match = line.match(/^####\s+(.+)$/);

    // Count words in non-heading lines
    if (!h1Match && !h2Match && !h3Match && !h4Match) {
      const words = line.trim().split(/\s+/).filter(w => w.length > 0);
      wordsSinceLastHeading += words.length;
    }

    const addHeading = (level: number, headingTitle: string) => {
      // Update previous heading's word count
      if (currentHeadingIndex >= 0) {
        headings[currentHeadingIndex].wordCount = wordsSinceLastHeading;
      }
      wordsSinceLastHeading = 0;
      currentHeadingIndex = headings.length;

      const headingId = `h${level}-${idx}-${timestamp}`;
      headingMap.set(headingId, idx + 1); // Line numbers are 1-indexed

      headings.push({
        level,
        title: headingTitle,
        id: headingId,
        lineIndex: idx,
        wordCount: 0,
      });
    };

    if (h1Match) addHeading(1, h1Match[1]);
    else if (h2Match) addHeading(2, h2Match[1]);
    else if (h3Match) addHeading(3, h3Match[1]);
    else if (h4Match) addHeading(4, h4Match[1]);
  });

  // Update last heading's word count
  if (currentHeadingIndex >= 0) {
    headings[currentHeadingIndex].wordCount = wordsSinceLastHeading;
  }

  // If no headings found, create a simple document node
  if (headings.length === 0) {
    const totalWords = content.trim().split(/\s+/).filter(w => w.length > 0).length;
    const rootId = `doc-root-${timestamp}`;
    headingMap.set(rootId, 1);
    nodes.push({
      id: rootId,
      type: 'structure',
      position: { x: 200, y: 50 },
      data: {
        label: title || 'Document',
        color: defaultColors.accent,
        level: 1,
        isRoot: true,
        wordCount: totalWords,
        ...callbacks,
      },
    });
    return { nodes, edges, headingMap };
  }

  // Create nodes with hierarchical positioning
  const parentStack: { id: string; level: number }[] = [];

  headings.forEach((heading, idx) => {
    const levelIdx = heading.level - 1;
    const xOffset = (heading.level - 1) * 180;

    // Calculate Y position based on index
    const yPos = 50 + idx * 90;

    nodes.push({
      id: heading.id,
      type: 'structure',
      position: { x: 100 + xOffset, y: yPos },
      data: {
        label: heading.title,
        color: levelColors[levelIdx] || defaultColors.accent,
        level: heading.level,
        isRoot: heading.level === 1 && idx === 0,
        wordCount: heading.wordCount,
        lineNumber: heading.lineIndex + 1,
        ...callbacks,
      },
    });

    // Create edges based on hierarchy
    while (parentStack.length > 0 && parentStack[parentStack.length - 1].level >= heading.level) {
      parentStack.pop();
    }

    if (parentStack.length > 0) {
      const parent = parentStack[parentStack.length - 1];
      edges.push({
        id: `e-${parent.id}-${heading.id}`,
        source: parent.id,
        target: heading.id,
        type: 'smoothstep',
        animated: false,
        style: { stroke: levelColors[levelIdx] || defaultColors.accent, strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: levelColors[levelIdx] || defaultColors.accent, width: 16, height: 16 },
      });
    }

    parentStack.push({ id: heading.id, level: heading.level });
  });

  return { nodes, edges, headingMap };
}

function StructureFlow({
  content,
  documentTitle,
  themeColors,
  onNodeClick,
  onStructureChange,
}: {
  content: string;
  documentTitle?: string;
  themeColors?: DocumentStructurePanelProps['themeColors'];
  onNodeClick?: (nodeId: string, lineNumber: number) => void;
  onStructureChange?: (newContent: string) => void;
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [headingMap, setHeadingMap] = useState<Map<string, number>>(new Map());

  // Callbacks for node actions
  const handleEdit = useCallback((id: string) => {
    const lineNumber = headingMap.get(id);
    if (lineNumber && onNodeClick) {
      onNodeClick(id, lineNumber);
    }
  }, [headingMap, onNodeClick]);

  const handleAddChild = useCallback((parentId: string) => {
    // Find parent node to determine child level
    const parentNode = nodes.find(n => n.id === parentId);
    if (!parentNode) return;

    const newLevel = (parentNode.data.level as number) + 1;
    const newId = `h${newLevel}-new-${Date.now()}`;

    // Add new node below parent
    const newNode: Node = {
      id: newId,
      type: 'structure',
      position: {
        x: parentNode.position.x + 180,
        y: parentNode.position.y + 90,
      },
      data: {
        label: 'New Section',
        color: levelColors[newLevel - 1] || defaultColors.accent,
        level: newLevel,
        isRoot: false,
        wordCount: 0,
        onEdit: handleEdit,
        onAddChild: handleAddChild,
        onDelete: handleDelete,
      },
    };

    // Add edge from parent to new node
    const newEdge: Edge = {
      id: `e-${parentId}-${newId}`,
      source: parentId,
      target: newId,
      type: 'smoothstep',
      style: { stroke: levelColors[newLevel - 1] || defaultColors.accent, strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: levelColors[newLevel - 1] || defaultColors.accent, width: 16, height: 16 },
    };

    setNodes(nds => [...nds, newNode]);
    setEdges(eds => [...eds, newEdge]);
  }, [nodes, setNodes, setEdges]);

  const handleDelete = useCallback((id: string) => {
    setNodes(nds => nds.filter(n => n.id !== id));
    setEdges(eds => eds.filter(e => e.source !== id && e.target !== id));
  }, [setNodes, setEdges]);

  // Parse content and update diagram
  useEffect(() => {
    const { nodes: newNodes, edges: newEdges, headingMap: newMap } = parseDocumentStructure(
      content,
      documentTitle,
      {
        onEdit: handleEdit,
        onAddChild: handleAddChild,
        onDelete: handleDelete,
      }
    );
    setNodes(newNodes);
    setEdges(newEdges);
    setHeadingMap(newMap);
  }, [content, documentTitle, setNodes, setEdges, handleEdit, handleAddChild, handleDelete]);

  // Handle new connections
  const onConnect: OnConnect = useCallback((params: Connection) => {
    const sourceNode = nodes.find(n => n.id === params.source);
    const color = sourceNode?.data?.color || defaultColors.accent;

    setEdges(eds => addEdge({
      ...params,
      type: 'smoothstep',
      style: { stroke: color, strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 },
    }, eds));
  }, [nodes, setEdges]);

  // Handle node click
  const handleNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    const lineNumber = headingMap.get(node.id);
    if (lineNumber && onNodeClick) {
      onNodeClick(node.id, lineNumber);
    }
  }, [headingMap, onNodeClick]);

  const bgColor = themeColors?.background || defaultColors.bgPrimary;

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onNodeClick={handleNodeClick}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.3, maxZoom: 1.2 }}
      minZoom={0.2}
      maxZoom={2.5}
      proOptions={{ hideAttribution: true }}
      style={{ background: bgColor }}
      connectionLineStyle={{ stroke: defaultColors.accent, strokeWidth: 2 }}
      defaultEdgeOptions={{
        type: 'smoothstep',
        style: { stroke: defaultColors.accent, strokeWidth: 2 },
      }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color={themeColors?.border || defaultColors.borderPrimary}
      />
      <Controls
        showZoom={true}
        showFitView={true}
        showInteractive={true}
        style={{
          background: defaultColors.bgSecondary,
          borderRadius: '8px',
          border: `1px solid ${defaultColors.borderPrimary}`,
        }}
      />
      <MiniMap
        nodeColor={(node) => node.data?.color || defaultColors.accent}
        maskColor="rgba(13, 17, 23, 0.8)"
        style={{
          background: defaultColors.bgSecondary,
          borderRadius: '8px',
          border: `1px solid ${defaultColors.borderPrimary}`,
        }}
        pannable
        zoomable
      />

      {/* Custom toolbar */}
      <Panel position="top-right" style={{ display: 'flex', gap: '4px' }}>
        <button
          onClick={() => {
            // Reset view
            const fitViewEvent = new CustomEvent('fitView');
            window.dispatchEvent(fitViewEvent);
          }}
          style={{
            padding: '8px',
            background: defaultColors.bgSecondary,
            border: `1px solid ${defaultColors.borderPrimary}`,
            borderRadius: '6px',
            cursor: 'pointer',
            color: defaultColors.textSecondary,
            display: 'flex',
            alignItems: 'center',
          }}
          title="Reset view"
        >
          <RotateCcw size={14} />
        </button>
      </Panel>
    </ReactFlow>
  );
}

export default function DocumentStructurePanel({
  content,
  documentTitle,
  onClose,
  isExpanded,
  onToggleExpand,
  onNodeClick,
  onStructureChange,
  themeColors,
}: DocumentStructurePanelProps) {
  const bgColor = themeColors?.background || defaultColors.bgPrimary;
  const surfaceColor = themeColors?.surface || defaultColors.bgSecondary;
  const textColor = themeColors?.text || defaultColors.textPrimary;
  const textSecondaryColor = themeColors?.textSecondary || defaultColors.textSecondary;
  const borderColor = themeColors?.border || defaultColors.borderPrimary;
  const accentColor = themeColors?.accent || defaultColors.accent;

  // Resize state
  const [panelWidth, setPanelWidth] = useState(400);
  const [isResizing, setIsResizing] = useState(false);
  const resizeRef = useRef<HTMLDivElement>(null);

  // Handle resize drag
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const newWidth = window.innerWidth - e.clientX;
      setPanelWidth(Math.max(300, Math.min(800, newWidth)));
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Count headings for stats
  const headingStats = useMemo(() => {
    const h1 = (content.match(/^#\s+/gm) || []).length;
    const h2 = (content.match(/^##\s+/gm) || []).length;
    const h3 = (content.match(/^###\s+/gm) || []).length;
    const h4 = (content.match(/^####\s+/gm) || []).length;
    return { total: h1 + h2 + h3 + h4, h1, h2, h3, h4 };
  }, [content]);

  return (
    <div style={{
      height: '100%',
      width: isExpanded ? '100%' : `${panelWidth}px`,
      display: 'flex',
      flexDirection: 'column',
      background: bgColor,
      position: 'relative',
      transition: isResizing ? 'none' : 'width 0.2s ease',
    }}>
      {/* Resize handle */}
      {!isExpanded && (
        <div
          ref={resizeRef}
          onMouseDown={() => setIsResizing(true)}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '6px',
            cursor: 'ew-resize',
            background: isResizing ? accentColor : 'transparent',
            borderLeft: `1px solid ${borderColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            transition: 'background 0.15s ease',
          }}
          onMouseEnter={(e) => {
            if (!isResizing) {
              e.currentTarget.style.background = `${accentColor}40`;
            }
          }}
          onMouseLeave={(e) => {
            if (!isResizing) {
              e.currentTarget.style.background = 'transparent';
            }
          }}
        >
          <GripVertical size={12} color={textSecondaryColor} style={{ opacity: 0.5 }} />
        </div>
      )}

      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        paddingLeft: '20px',
        background: surfaceColor,
        borderBottom: `1px solid ${borderColor}`,
        borderLeft: `1px solid ${borderColor}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <GitBranch size={16} color={accentColor} />
          <span style={{ fontSize: '14px', fontWeight: 600, color: textColor }}>
            Structure View
          </span>
          <div style={{ display: 'flex', gap: '4px' }}>
            {headingStats.h1 > 0 && (
              <span style={{
                fontSize: '10px',
                padding: '2px 5px',
                background: `${levelColors[0]}20`,
                color: levelColors[0],
                borderRadius: '3px',
              }}>
                H1: {headingStats.h1}
              </span>
            )}
            {headingStats.h2 > 0 && (
              <span style={{
                fontSize: '10px',
                padding: '2px 5px',
                background: `${levelColors[1]}20`,
                color: levelColors[1],
                borderRadius: '3px',
              }}>
                H2: {headingStats.h2}
              </span>
            )}
            {headingStats.h3 > 0 && (
              <span style={{
                fontSize: '10px',
                padding: '2px 5px',
                background: `${levelColors[2]}20`,
                color: levelColors[2],
                borderRadius: '3px',
              }}>
                H3: {headingStats.h3}
              </span>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              style={{
                padding: '6px',
                background: 'transparent',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                color: textSecondaryColor,
                display: 'flex',
                alignItems: 'center',
              }}
              title={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              style={{
                padding: '6px',
                background: 'transparent',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                color: textSecondaryColor,
                display: 'flex',
                alignItems: 'center',
              }}
              title="Close structure view"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Diagram Area */}
      <div style={{ flex: 1, position: 'relative', marginLeft: '6px' }}>
        <ReactFlowProvider>
          <StructureFlow
            content={content}
            documentTitle={documentTitle}
            themeColors={themeColors}
            onNodeClick={onNodeClick}
            onStructureChange={onStructureChange}
          />
        </ReactFlowProvider>
      </div>

      {/* Footer with help and stats */}
      <div style={{
        padding: '10px 16px',
        paddingLeft: '20px',
        background: surfaceColor,
        borderTop: `1px solid ${borderColor}`,
        borderLeft: `1px solid ${borderColor}`,
        fontSize: '11px',
        color: textSecondaryColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Move size={12} /> Drag nodes
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Link size={12} /> Connect sections
          </span>
        </div>
        <span style={{ color: accentColor, fontWeight: 500 }}>
          {headingStats.total} sections
        </span>
      </div>
    </div>
  );
}
