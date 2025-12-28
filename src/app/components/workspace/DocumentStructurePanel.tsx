/**
 * DocumentStructurePanel - Real-time document structure visualization
 * Displays document headings as an interactive diagram
 */

import React, { useMemo, useCallback, useEffect } from 'react';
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
  type Node,
  type Edge,
  type NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { RefreshCw, Maximize2, X, ZoomIn, ZoomOut, GitBranch } from 'lucide-react';

// Simplified node components for structure view
const StructureDocumentNode = ({ data, selected }: { data: any; selected?: boolean }) => {
  const color = data.color || '#7C85ED';
  return (
    <div
      style={{
        background: data.isRoot ? color : '#21262D',
        borderRadius: '8px',
        border: `2px solid ${selected ? color : '#30363D'}`,
        padding: '10px 14px',
        minWidth: '120px',
        maxWidth: '200px',
        boxShadow: selected ? `0 0 0 2px ${color}30` : '0 2px 8px rgba(0,0,0,0.2)',
        cursor: 'grab',
      }}
    >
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
        }}>
          {data.label}
        </span>
      </div>
      {data.wordCount > 0 && (
        <div style={{
          fontSize: '11px',
          color: data.isRoot ? 'rgba(255,255,255,0.7)' : '#8B949E',
          marginTop: '4px',
          paddingLeft: '12px',
        }}>
          {data.wordCount} words
        </div>
      )}
    </div>
  );
};

const nodeTypes: NodeTypes = {
  structure: StructureDocumentNode,
};

// Theme colors
const colors = {
  bgPrimary: '#0D1117',
  bgSecondary: '#161B22',
  borderPrimary: '#30363D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  accent: '#7C85ED',
  success: '#3FB950',
  warning: '#D29922',
  info: '#58A6FF',
};

const levelColors = [colors.accent, colors.success, colors.warning, colors.info, '#A371F7'];

interface DocumentStructurePanelProps {
  content: string;
  documentTitle?: string;
  onClose?: () => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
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
function parseDocumentStructure(content: string, title?: string): { nodes: Node[], edges: Edge[] } {
  const lines = content.split('\n');
  const timestamp = Date.now();
  const nodes: Node[] = [];
  const edges: Edge[] = [];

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

      headings.push({
        level,
        title: headingTitle,
        id: `h${level}-${idx}-${timestamp}`,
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
    nodes.push({
      id: `doc-root-${timestamp}`,
      type: 'structure',
      position: { x: 200, y: 50 },
      data: {
        label: title || 'Document',
        color: colors.accent,
        level: 1,
        isRoot: true,
        wordCount: totalWords,
      },
    });
    return { nodes, edges };
  }

  // Create nodes with hierarchical positioning
  const levelCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
  const parentStack: { id: string; level: number }[] = [];

  headings.forEach((heading, idx) => {
    const levelIdx = heading.level - 1;
    const xOffset = (heading.level - 1) * 160;

    // Calculate Y position based on index
    const yPos = 50 + idx * 80;

    nodes.push({
      id: heading.id,
      type: 'structure',
      position: { x: 100 + xOffset, y: yPos },
      data: {
        label: heading.title,
        color: levelColors[levelIdx] || colors.accent,
        level: heading.level,
        isRoot: heading.level === 1 && idx === 0,
        wordCount: heading.wordCount,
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
        style: { stroke: colors.accent, strokeWidth: 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent, width: 15, height: 15 },
      });
    }

    parentStack.push({ id: heading.id, level: heading.level });
    levelCounts[heading.level]++;
  });

  return { nodes, edges };
}

function StructureFlow({ content, documentTitle, themeColors }: {
  content: string;
  documentTitle?: string;
  themeColors?: DocumentStructurePanelProps['themeColors'];
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Parse content and update diagram
  useEffect(() => {
    const { nodes: newNodes, edges: newEdges } = parseDocumentStructure(content, documentTitle);
    setNodes(newNodes);
    setEdges(newEdges);
  }, [content, documentTitle, setNodes, setEdges]);

  const bgColor = themeColors?.background || colors.bgPrimary;

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.3, maxZoom: 1.2 }}
      minZoom={0.3}
      maxZoom={2}
      proOptions={{ hideAttribution: true }}
      style={{ background: bgColor }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color={themeColors?.border || colors.borderPrimary}
      />
      <Controls
        showZoom={true}
        showFitView={true}
        showInteractive={false}
        style={{
          background: colors.bgSecondary,
          borderRadius: '8px',
          border: `1px solid ${colors.borderPrimary}`,
        }}
      />
      <MiniMap
        nodeColor={(node) => node.data?.color || colors.accent}
        maskColor="rgba(13, 17, 23, 0.8)"
        style={{
          background: colors.bgSecondary,
          borderRadius: '8px',
          border: `1px solid ${colors.borderPrimary}`,
        }}
        pannable
        zoomable
      />
    </ReactFlow>
  );
}

export default function DocumentStructurePanel({
  content,
  documentTitle,
  onClose,
  isExpanded,
  onToggleExpand,
  themeColors,
}: DocumentStructurePanelProps) {
  const bgColor = themeColors?.background || colors.bgPrimary;
  const surfaceColor = themeColors?.surface || colors.bgSecondary;
  const textColor = themeColors?.text || colors.textPrimary;
  const textSecondaryColor = themeColors?.textSecondary || colors.textSecondary;
  const borderColor = themeColors?.border || colors.borderPrimary;
  const accentColor = themeColors?.accent || colors.accent;

  // Count headings for stats
  const headingCount = useMemo(() => {
    const h1 = (content.match(/^#\s+/gm) || []).length;
    const h2 = (content.match(/^##\s+/gm) || []).length;
    const h3 = (content.match(/^###\s+/gm) || []).length;
    return h1 + h2 + h3;
  }, [content]);

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: bgColor,
      borderLeft: `1px solid ${borderColor}`,
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        background: surfaceColor,
        borderBottom: `1px solid ${borderColor}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <GitBranch size={16} color={accentColor} />
          <span style={{ fontSize: '14px', fontWeight: 600, color: textColor }}>
            Structure View
          </span>
          <span style={{
            fontSize: '11px',
            padding: '2px 6px',
            background: `${accentColor}20`,
            color: accentColor,
            borderRadius: '4px',
          }}>
            {headingCount} sections
          </span>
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
              <Maximize2 size={14} />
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
      <div style={{ flex: 1, position: 'relative' }}>
        <ReactFlowProvider>
          <StructureFlow
            content={content}
            documentTitle={documentTitle}
            themeColors={themeColors}
          />
        </ReactFlowProvider>
      </div>

      {/* Footer with help text */}
      <div style={{
        padding: '8px 16px',
        background: surfaceColor,
        borderTop: `1px solid ${borderColor}`,
        fontSize: '11px',
        color: textSecondaryColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span>Drag to pan, scroll to zoom</span>
        <span style={{ color: accentColor }}>Real-time sync</span>
      </div>
    </div>
  );
}
