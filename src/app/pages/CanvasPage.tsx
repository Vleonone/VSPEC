/**
 * VSPEC Canvas - Structure Diagram Workspace
 * Obsidian-style dark theme with professional grid background
 */

import React, { useState, useCallback, useRef, useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  Panel,
  BackgroundVariant,
  ConnectionMode,
  MarkerType,
  type Node,
  type Edge,
  type Connection,
  type NodeTypes,
  type EdgeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Sparkles,
  Layout,
  Save,
  Download,
  Upload,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid3X3,
  ArrowLeft,
  FileText,
  Box,
  Circle,
  Diamond,
  Hexagon,
  MessageSquare,
  Image,
  Link2,
  Loader2,
  Check,
  X,
  Settings,
  Palette,
  Move,
  MousePointer,
  ChevronDown,
  ChevronRight,
  Undo2,
  Redo2,
  Hand,
  Type,
  Layers,
  MoreHorizontal,
  Search,
  FolderTree,
  GitBranch,
  Workflow,
  Clock,
  Star,
  Play,
  Pause,
  Edit3,
  Copy,
  PlusCircle,
  Smile,
  Zap,
  Target,
  Flag,
  Bookmark,
  Heart,
  Shield,
  Globe,
  Database,
  Server,
  Cloud,
  Lock,
  Key,
  User,
  Users,
  Folder,
  File,
  Code,
  Terminal,
  Activity,
  TrendingUp,
  BarChart2,
  PieChart,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResponsive } from '../hooks/useResponsive';
import { logger } from '../../lib/logger';
import VspecLogoWithWordmark from '../components/VspecLogoWithWordmark';

// Custom Node Components
import DocumentNode from '../components/canvas/DocumentNode';
import TextNode from '../components/canvas/TextNode';
import ImageNode from '../components/canvas/ImageNode';
import GroupNode from '../components/canvas/GroupNode';
import CodeBlockNode from '../components/canvas/CodeBlockNode';
import LinkEmbedNode from '../components/canvas/LinkEmbedNode';
import MarkdownNode from '../components/canvas/MarkdownNode';

// Custom Edge Components
import AnimatedEdge from '../components/canvas/AnimatedEdge';
import SmoothEdge from '../components/canvas/SmoothEdge';

// Animation Components
import { AILoadingAnimation, EmptyCanvasAnimation } from '../components/animations';

// Dark Theme Colors
const colors = {
  // Backgrounds
  bgPrimary: '#0D1117',      // Main background
  bgSecondary: '#161B22',    // Sidebar/panels
  bgTertiary: '#21262D',     // Cards/elevated surfaces
  bgHover: '#30363D',        // Hover states
  bgActive: '#388BFD20',     // Active/selected states

  // Borders
  borderPrimary: '#30363D',
  borderSecondary: '#21262D',
  borderActive: '#388BFD',

  // Text
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textMuted: '#6E7681',

  // Accent Colors
  accent: '#6C63FF',
  accentHover: '#8B93F0',
  accentMuted: '#6C63FF30',

  // Status Colors
  success: '#3FB950',
  warning: '#D29922',
  error: '#F85149',
  info: '#58A6FF',

  // Node Colors
  nodeColors: ['#6C63FF', '#3FB950', '#D29922', '#F85149', '#A371F7', '#58A6FF'],
};

// Types
export interface CanvasTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  nodes: Node[];
  edges: Edge[];
  category: 'structure' | 'flow' | 'mindmap' | 'timeline';
}

export interface EdgeStyle {
  id: string;
  name: string;
  animated: boolean;
  type: string;
  style: React.CSSProperties;
  preview: React.ReactNode;
}

export interface Segment {
  id: string;
  name: string;
  type: 'state' | 'action' | 'condition' | 'event';
  color: string;
  icon?: string;
}

// Available icons for segments
const segmentIcons: { id: string; icon: LucideIcon }[] = [
  { id: 'circle', icon: Circle },
  { id: 'box', icon: Box },
  { id: 'diamond', icon: Diamond },
  { id: 'hexagon', icon: Hexagon },
  { id: 'star', icon: Star },
  { id: 'heart', icon: Heart },
  { id: 'flag', icon: Flag },
  { id: 'target', icon: Target },
  { id: 'zap', icon: Zap },
  { id: 'shield', icon: Shield },
  { id: 'globe', icon: Globe },
  { id: 'database', icon: Database },
  { id: 'server', icon: Server },
  { id: 'cloud', icon: Cloud },
  { id: 'lock', icon: Lock },
  { id: 'key', icon: Key },
  { id: 'user', icon: User },
  { id: 'users', icon: Users },
  { id: 'folder', icon: Folder },
  { id: 'file', icon: File },
  { id: 'code', icon: Code },
  { id: 'terminal', icon: Terminal },
  { id: 'activity', icon: Activity },
  { id: 'trending', icon: TrendingUp },
  { id: 'chart', icon: BarChart2 },
  { id: 'pie', icon: PieChart },
];

// Node Types Registration
const nodeTypes: NodeTypes = {
  document: DocumentNode,
  text: TextNode,
  image: ImageNode,
  group: GroupNode,
  codeblock: CodeBlockNode,
  linkembed: LinkEmbedNode,
  markdown: MarkdownNode,
};

// Edge Types Registration
const edgeTypes: EdgeTypes = {
  animated: AnimatedEdge,
  smooth: SmoothEdge,
};

// Edge Style Presets with visual previews
const edgeStyles: EdgeStyle[] = [
  {
    id: 'animated',
    name: 'Dynamic',
    animated: true,
    type: 'animated',
    style: { stroke: colors.accent, strokeWidth: 2 },
    preview: (
      <svg width="32" height="16" viewBox="0 0 32 16">
        <path d="M2 8 L30 8" stroke={colors.accent} strokeWidth="2" strokeDasharray="4 2" fill="none" />
      </svg>
    ),
  },
  {
    id: 'smooth',
    name: 'Smooth',
    animated: false,
    type: 'smooth',
    style: { stroke: colors.accent, strokeWidth: 2 },
    preview: (
      <svg width="32" height="16" viewBox="0 0 32 16">
        <path d="M2 14 Q16 0 30 14" stroke={colors.accent} strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    id: 'straight',
    name: 'Straight',
    animated: false,
    type: 'straight',
    style: { stroke: colors.textSecondary, strokeWidth: 1.5 },
    preview: (
      <svg width="32" height="16" viewBox="0 0 32 16">
        <path d="M2 8 L30 8" stroke={colors.textSecondary} strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    id: 'step',
    name: 'Step',
    animated: false,
    type: 'smoothstep',
    style: { stroke: colors.accent, strokeWidth: 2 },
    preview: (
      <svg width="32" height="16" viewBox="0 0 32 16">
        <path d="M2 14 L2 8 L30 8 L30 2" stroke={colors.accent} strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    id: 'dashed',
    name: 'Dashed',
    animated: false,
    type: 'smooth',
    style: { stroke: colors.textMuted, strokeWidth: 1.5, strokeDasharray: '5,5' },
    preview: (
      <svg width="32" height="16" viewBox="0 0 32 16">
        <path d="M2 8 L30 8" stroke={colors.textMuted} strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
      </svg>
    ),
  },
];

// Document Structure Segments
const sampleSegments: Segment[] = [
  { id: 'intro', name: 'Introduction', type: 'state', color: colors.accent, icon: 'file' },
  { id: 'overview', name: 'Overview', type: 'state', color: colors.success, icon: 'globe' },
  { id: 'chapter', name: 'Chapter', type: 'state', color: colors.warning, icon: 'folder' },
  { id: 'section', name: 'Section', type: 'action', color: colors.info, icon: 'code' },
  { id: 'conclusion', name: 'Conclusion', type: 'state', color: colors.error, icon: 'flag' },
];

// Helper to get icon component
const getSegmentIcon = (iconId?: string) => {
  const found = segmentIcons.find(i => i.id === iconId);
  return found ? found.icon : Circle;
};

// Template Presets
const templates: CanvasTemplate[] = [
  {
    id: 'mindmap',
    name: 'Mind Map',
    description: 'Radial structure for brainstorming',
    icon: <Circle size={20} />,
    category: 'mindmap',
    nodes: [
      { id: 'center', type: 'document', position: { x: 400, y: 300 }, data: { label: 'Central Topic', color: colors.accent } },
      { id: 'branch1', type: 'text', position: { x: 200, y: 150 }, data: { label: 'Branch 1', color: colors.success } },
      { id: 'branch2', type: 'text', position: { x: 600, y: 150 }, data: { label: 'Branch 2', color: colors.warning } },
      { id: 'branch3', type: 'text', position: { x: 200, y: 450 }, data: { label: 'Branch 3', color: colors.error } },
      { id: 'branch4', type: 'text', position: { x: 600, y: 450 }, data: { label: 'Branch 4', color: '#A371F7' } },
    ],
    edges: [
      { id: 'e1', source: 'center', target: 'branch1', type: 'smooth' },
      { id: 'e2', source: 'center', target: 'branch2', type: 'smooth' },
      { id: 'e3', source: 'center', target: 'branch3', type: 'smooth' },
      { id: 'e4', source: 'center', target: 'branch4', type: 'smooth' },
    ],
  },
  {
    id: 'flowchart',
    name: 'Flowchart',
    description: 'Step-by-step process visualization',
    icon: <Box size={20} />,
    category: 'flow',
    nodes: [
      { id: 'start', type: 'document', position: { x: 400, y: 50 }, data: { label: 'Start', color: colors.success, shape: 'rounded' } },
      { id: 'step1', type: 'document', position: { x: 400, y: 150 }, data: { label: 'Step 1', color: colors.accent } },
      { id: 'decision', type: 'document', position: { x: 400, y: 250 }, data: { label: 'Decision?', color: colors.warning, shape: 'diamond' } },
      { id: 'step2a', type: 'document', position: { x: 250, y: 350 }, data: { label: 'Yes', color: colors.accent } },
      { id: 'step2b', type: 'document', position: { x: 550, y: 350 }, data: { label: 'No', color: colors.accent } },
      { id: 'end', type: 'document', position: { x: 400, y: 450 }, data: { label: 'End', color: colors.error, shape: 'rounded' } },
    ],
    edges: [
      { id: 'e1', source: 'start', target: 'step1', type: 'smoothstep', animated: true },
      { id: 'e2', source: 'step1', target: 'decision', type: 'smoothstep', animated: true },
      { id: 'e3', source: 'decision', target: 'step2a', type: 'smoothstep', label: 'Yes' },
      { id: 'e4', source: 'decision', target: 'step2b', type: 'smoothstep', label: 'No' },
      { id: 'e5', source: 'step2a', target: 'end', type: 'smoothstep' },
      { id: 'e6', source: 'step2b', target: 'end', type: 'smoothstep' },
    ],
  },
  {
    id: 'stateMachine',
    name: 'State Machine',
    description: 'State transitions and events',
    icon: <Workflow size={20} />,
    category: 'flow',
    nodes: [
      { id: 'idle', type: 'document', position: { x: 150, y: 200 }, data: { label: 'Idle', color: colors.info, isInitial: true } },
      { id: 'walk', type: 'document', position: { x: 400, y: 100 }, data: { label: 'Walk', color: colors.accent } },
      { id: 'run', type: 'document', position: { x: 650, y: 200 }, data: { label: 'Run', color: colors.success } },
      { id: 'jump', type: 'document', position: { x: 400, y: 350 }, data: { label: 'Jump', color: colors.warning } },
    ],
    edges: [
      { id: 'e1', source: 'idle', target: 'walk', type: 'smooth', animated: true, label: 'move' },
      { id: 'e2', source: 'walk', target: 'run', type: 'smooth', animated: true, label: 'sprint' },
      { id: 'e3', source: 'walk', target: 'jump', type: 'smooth', label: 'jump' },
      { id: 'e4', source: 'run', target: 'walk', type: 'smooth', label: 'slow' },
      { id: 'e5', source: 'jump', target: 'idle', type: 'smooth', label: 'land' },
    ],
  },
  {
    id: 'hierarchy',
    name: 'Hierarchy',
    description: 'Top-down organizational structure',
    icon: <Layout size={20} />,
    category: 'structure',
    nodes: [
      { id: 'root', type: 'document', position: { x: 400, y: 50 }, data: { label: 'CEO', color: colors.accent } },
      { id: 'l1-1', type: 'document', position: { x: 200, y: 150 }, data: { label: 'CTO', color: colors.success } },
      { id: 'l1-2', type: 'document', position: { x: 400, y: 150 }, data: { label: 'CFO', color: colors.warning } },
      { id: 'l1-3', type: 'document', position: { x: 600, y: 150 }, data: { label: 'COO', color: '#A371F7' } },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'l1-1', type: 'smoothstep' },
      { id: 'e2', source: 'root', target: 'l1-2', type: 'smoothstep' },
      { id: 'e3', source: 'root', target: 'l1-3', type: 'smoothstep' },
    ],
  },
  {
    id: 'blank',
    name: 'Blank Canvas',
    description: 'Start from scratch',
    icon: <Grid3X3 size={20} />,
    category: 'structure',
    nodes: [],
    edges: [],
  },
  {
    id: 'userjourney',
    name: 'User Journey',
    description: 'Map user experience flow',
    icon: <User size={20} />,
    category: 'flow',
    nodes: [
      { id: 'awareness', type: 'document', position: { x: 100, y: 200 }, data: { label: 'Awareness', color: colors.info, description: 'User discovers product' } },
      { id: 'consideration', type: 'document', position: { x: 300, y: 200 }, data: { label: 'Consideration', color: colors.warning, description: 'User evaluates options' } },
      { id: 'decision', type: 'document', position: { x: 500, y: 200 }, data: { label: 'Decision', color: colors.accent, description: 'User makes purchase' } },
      { id: 'retention', type: 'document', position: { x: 700, y: 200 }, data: { label: 'Retention', color: colors.success, description: 'User stays engaged' } },
      { id: 'advocacy', type: 'document', position: { x: 900, y: 200 }, data: { label: 'Advocacy', color: '#A371F7', description: 'User recommends' } },
      { id: 'note1', type: 'markdown', position: { x: 100, y: 50 }, data: { label: 'Touchpoints', content: '## Touchpoints\n- Social media\n- Ads\n- Word of mouth' } },
    ],
    edges: [
      { id: 'e1', source: 'awareness', target: 'consideration', type: 'smooth', animated: true },
      { id: 'e2', source: 'consideration', target: 'decision', type: 'smooth', animated: true },
      { id: 'e3', source: 'decision', target: 'retention', type: 'smooth', animated: true },
      { id: 'e4', source: 'retention', target: 'advocacy', type: 'smooth', animated: true },
    ],
  },
  {
    id: 'apiflow',
    name: 'API Flow',
    description: 'Document API architecture',
    icon: <Server size={20} />,
    category: 'structure',
    nodes: [
      { id: 'client', type: 'document', position: { x: 100, y: 200 }, data: { label: 'Client App', color: colors.info, icon: 'globe' } },
      { id: 'gateway', type: 'document', position: { x: 350, y: 200 }, data: { label: 'API Gateway', color: colors.warning, icon: 'shield' } },
      { id: 'auth', type: 'document', position: { x: 350, y: 50 }, data: { label: 'Auth Service', color: colors.error, icon: 'lock' } },
      { id: 'service1', type: 'document', position: { x: 600, y: 100 }, data: { label: 'User Service', color: colors.accent, icon: 'user' } },
      { id: 'service2', type: 'document', position: { x: 600, y: 250 }, data: { label: 'Order Service', color: colors.accent, icon: 'file' } },
      { id: 'db', type: 'document', position: { x: 850, y: 175 }, data: { label: 'Database', color: colors.success, icon: 'database' } },
      { id: 'endpoint', type: 'codeblock', position: { x: 100, y: 350 }, data: { label: 'Endpoint', code: 'GET /api/v1/users\nPOST /api/v1/orders\nPUT /api/v1/users/:id', language: 'text' } },
    ],
    edges: [
      { id: 'e1', source: 'client', target: 'gateway', type: 'smooth', animated: true },
      { id: 'e2', source: 'gateway', target: 'auth', type: 'smooth' },
      { id: 'e3', source: 'gateway', target: 'service1', type: 'smooth' },
      { id: 'e4', source: 'gateway', target: 'service2', type: 'smooth' },
      { id: 'e5', source: 'service1', target: 'db', type: 'smooth' },
      { id: 'e6', source: 'service2', target: 'db', type: 'smooth' },
    ],
  },
  {
    id: 'kanban',
    name: 'Project Board',
    description: 'Kanban-style task board',
    icon: <Layout size={20} />,
    category: 'structure',
    nodes: [
      { id: 'todo-group', type: 'group', position: { x: 50, y: 50 }, data: { label: 'To Do', color: colors.textSecondary, width: 220, height: 300 } },
      { id: 'progress-group', type: 'group', position: { x: 300, y: 50 }, data: { label: 'In Progress', color: colors.warning, width: 220, height: 300 } },
      { id: 'done-group', type: 'group', position: { x: 550, y: 50 }, data: { label: 'Done', color: colors.success, width: 220, height: 300 } },
      { id: 'task1', type: 'text', position: { x: 70, y: 100 }, data: { label: 'Design mockups', color: colors.accent } },
      { id: 'task2', type: 'text', position: { x: 70, y: 150 }, data: { label: 'Write specs', color: colors.info } },
      { id: 'task3', type: 'text', position: { x: 320, y: 100 }, data: { label: 'Build API', color: colors.warning } },
      { id: 'task4', type: 'text', position: { x: 570, y: 100 }, data: { label: 'Setup CI/CD', color: colors.success } },
    ],
    edges: [],
  },
  {
    id: 'timeline',
    name: 'Timeline',
    description: 'Project timeline view',
    icon: <Clock size={20} />,
    category: 'timeline',
    nodes: [
      { id: 'q1', type: 'document', position: { x: 100, y: 150 }, data: { label: 'Q1 2024', color: colors.info, description: 'Research & Planning' } },
      { id: 'q2', type: 'document', position: { x: 350, y: 150 }, data: { label: 'Q2 2024', color: colors.warning, description: 'Development' } },
      { id: 'q3', type: 'document', position: { x: 600, y: 150 }, data: { label: 'Q3 2024', color: colors.accent, description: 'Testing & QA' } },
      { id: 'q4', type: 'document', position: { x: 850, y: 150 }, data: { label: 'Q4 2024', color: colors.success, description: 'Launch' } },
      { id: 'milestone1', type: 'text', position: { x: 100, y: 280 }, data: { label: '🎯 Kickoff', color: colors.info } },
      { id: 'milestone2', type: 'text', position: { x: 350, y: 280 }, data: { label: '🚀 MVP Ready', color: colors.warning } },
      { id: 'milestone3', type: 'text', position: { x: 600, y: 280 }, data: { label: '✅ Beta Launch', color: colors.accent } },
      { id: 'milestone4', type: 'text', position: { x: 850, y: 280 }, data: { label: '🎉 Go Live', color: colors.success } },
    ],
    edges: [
      { id: 'e1', source: 'q1', target: 'q2', type: 'smooth', animated: true },
      { id: 'e2', source: 'q2', target: 'q3', type: 'smooth', animated: true },
      { id: 'e3', source: 'q3', target: 'q4', type: 'smooth', animated: true },
    ],
  },
  {
    id: 'database',
    name: 'Database Schema',
    description: 'Entity relationship diagram',
    icon: <Database size={20} />,
    category: 'structure',
    nodes: [
      { id: 'users', type: 'codeblock', position: { x: 100, y: 100 }, data: { label: 'Users', code: 'CREATE TABLE users (\n  id UUID PRIMARY KEY,\n  email VARCHAR(255),\n  name VARCHAR(100),\n  created_at TIMESTAMP\n);', language: 'sql' } },
      { id: 'orders', type: 'codeblock', position: { x: 500, y: 100 }, data: { label: 'Orders', code: 'CREATE TABLE orders (\n  id UUID PRIMARY KEY,\n  user_id UUID REFERENCES users,\n  total DECIMAL(10,2),\n  status VARCHAR(50)\n);', language: 'sql' } },
      { id: 'products', type: 'codeblock', position: { x: 100, y: 350 }, data: { label: 'Products', code: 'CREATE TABLE products (\n  id UUID PRIMARY KEY,\n  name VARCHAR(255),\n  price DECIMAL(10,2),\n  stock INTEGER\n);', language: 'sql' } },
      { id: 'order_items', type: 'codeblock', position: { x: 500, y: 350 }, data: { label: 'Order Items', code: 'CREATE TABLE order_items (\n  order_id UUID REFERENCES orders,\n  product_id UUID REFERENCES products,\n  quantity INTEGER\n);', language: 'sql' } },
    ],
    edges: [
      { id: 'e1', source: 'users', target: 'orders', type: 'smooth', label: '1:N' },
      { id: 'e2', source: 'orders', target: 'order_items', type: 'smooth', label: '1:N' },
      { id: 'e3', source: 'products', target: 'order_items', type: 'smooth', label: '1:N' },
    ],
  },
];

// Initial empty state
const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

// Zoom Controls Component - must be inside ReactFlow
function ZoomControls({ showHelpPanel, setShowHelpPanel }: { showHelpPanel: boolean; setShowHelpPanel: (v: boolean) => void }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  return (
    <Panel position="bottom-right" style={{ marginBottom: '20px', marginRight: '16px' }}>
      <div style={{
        background: colors.bgSecondary,
        borderRadius: '8px',
        border: `1px solid ${colors.borderPrimary}`,
        padding: '4px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
      }}>
        <DarkMiniButton icon={<ZoomIn size={16} />} tooltip="Zoom In" onClick={() => zoomIn()} />
        <DarkMiniButton icon={<ZoomOut size={16} />} tooltip="Zoom Out" onClick={() => zoomOut()} />
        <DarkMiniButton icon={<Maximize2 size={16} />} tooltip="Fit View" onClick={() => fitView()} />
        <div style={{ height: '1px', background: colors.borderPrimary, margin: '4px 0' }} />
        <DarkMiniButton
          icon={<HelpCircle size={16} />}
          tooltip="Keyboard Shortcuts"
          onClick={() => setShowHelpPanel(!showHelpPanel)}
        />
      </div>
    </Panel>
  );
}

// Tool types
type ToolType = 'select' | 'hand' | 'document' | 'text' | 'image' | 'group' | 'codeblock' | 'linkembed' | 'markdown';

// Tab types for sidebar
type SidebarTab = 'segments' | 'animations';

// AI Diagram types
type AIDiagramType = 'structure' | 'flow' | 'interaction';

export default function CanvasPage() {
  const { isMobile } = useResponsive();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  // State
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [showTemplates, setShowTemplates] = useState(true);
  const [selectedEdgeStyle, setSelectedEdgeStyle] = useState<EdgeStyle>(edgeStyles[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [canvasName, setCanvasName] = useState('Untitled Canvas');
  const [bgVariant, setBgVariant] = useState<BackgroundVariant>(BackgroundVariant.Dots);
  const [activeTool, setActiveTool] = useState<ToolType>('select');
  const [showEdgePanel, setShowEdgePanel] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>('segments');
  const [searchQuery, setSearchQuery] = useState('');
  const [segments, setSegments] = useState<Segment[]>(sampleSegments);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Context menu state
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; segment: Segment } | null>(null);
  const [editingSegmentId, setEditingSegmentId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const editInputRef = useRef<HTMLInputElement>(null);
  const [iconPickerOpen, setIconPickerOpen] = useState<string | null>(null);
  const [colorPickerOpen, setColorPickerOpen] = useState<string | null>(null);
  const [isCanvasHovered, setIsCanvasHovered] = useState(false);
  const [showHelpPanel, setShowHelpPanel] = useState(false);

  // AI Generation Modal State
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiInputContent, setAIInputContent] = useState('');
  const [aiDiagramType, setAIDiagramType] = useState<AIDiagramType>('structure');

  // Filtered segments based on search
  const filteredSegments = useMemo(() => {
    if (!searchQuery) return segments;
    return segments.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [segments, searchQuery]);

  // Close context menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setContextMenu(null);
      setIconPickerOpen(null);
      setColorPickerOpen(null);
    };
    if (contextMenu || iconPickerOpen || colorPickerOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [contextMenu, iconPickerOpen, colorPickerOpen]);

  // Focus edit input when editing
  React.useEffect(() => {
    if (editingSegmentId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingSegmentId]);

  // Context menu handlers
  const handleContextMenu = useCallback((e: React.MouseEvent, segment: Segment) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, segment });
  }, []);

  const handleRename = useCallback((segment: Segment) => {
    setEditingSegmentId(segment.id);
    setEditingName(segment.name);
    setContextMenu(null);
  }, []);

  const handleRenameSubmit = useCallback(() => {
    if (editingSegmentId && editingName.trim()) {
      setSegments(prev => prev.map(s => 
        s.id === editingSegmentId ? { ...s, name: editingName.trim() } : s
      ));
    }
    setEditingSegmentId(null);
    setEditingName('');
  }, [editingSegmentId, editingName]);

  const handleDuplicate = useCallback((segment: Segment) => {
    const newSegment: Segment = {
      id: `seg-${Date.now()}`,
      name: `${segment.name} (Copy)`,
      type: segment.type,
      color: segment.color,
    };
    setSegments(prev => [...prev, newSegment]);
    setContextMenu(null);
  }, []);

  const openColorPicker = useCallback((segment: Segment) => {
    setColorPickerOpen(segment.id);
    setContextMenu(null);
  }, []);

  const handleChangeColor = useCallback((segmentId: string, newColor: string) => {
    setSegments(prev => prev.map(s =>
      s.id === segmentId ? { ...s, color: newColor } : s
    ));
    setColorPickerOpen(null);
  }, []);

  const handleDeleteSegment = useCallback((segmentId: string) => {
    setSegments(prev => prev.filter(s => s.id !== segmentId));
    setContextMenu(null);
  }, []);

  const handleChangeIcon = useCallback((segmentId: string, iconId: string) => {
    setSegments(prev => prev.map(s => 
      s.id === segmentId ? { ...s, icon: iconId } : s
    ));
    setIconPickerOpen(null);
    setContextMenu(null);
  }, []);

  const openIconPicker = useCallback((segment: Segment) => {
    setIconPickerOpen(segment.id);
    setContextMenu(null);
  }, []);

  // Callbacks
  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge: Edge = {
        ...params,
        id: `e-${Date.now()}`,
        type: selectedEdgeStyle.type,
        animated: selectedEdgeStyle.animated,
        style: selectedEdgeStyle.style,
        markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent },
      } as Edge;
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [setEdges, selectedEdgeStyle]
  );

  // Apply template
  const applyTemplate = useCallback((template: CanvasTemplate) => {
    const timestamp = Date.now();
    setNodes(template.nodes.map(node => ({
      ...node,
      id: `${node.id}-${timestamp}`,
    })));
    setEdges(template.edges.map(edge => ({
      ...edge,
      id: `${edge.id}-${timestamp}`,
      source: `${edge.source}-${timestamp}`,
      target: `${edge.target}-${timestamp}`,
      style: { stroke: colors.accent, strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent },
    })));
    setShowTemplates(false);
    setCanvasName(template.name);
  }, [setNodes, setEdges]);

  // Add new node
  const addNode = useCallback((type: 'document' | 'text' | 'image' | 'group' | 'codeblock' | 'linkembed' | 'markdown', data?: Partial<Node['data']>) => {
    const labels: Record<string, string> = {
      document: 'New Document',
      text: 'Text',
      image: 'Image',
      group: 'Group',
      codeblock: 'Code Block',
      linkembed: 'Link',
      markdown: 'Note',
    };
    const newNode: Node = {
      id: `node-${Date.now()}`,
      type,
      position: { x: 400 + Math.random() * 100, y: 300 + Math.random() * 100 },
      data: {
        label: data?.label || labels[type] || 'Node',
        color: data?.color || colors.accent,
        ...data,
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setActiveTool('select');
  }, [setNodes]);

  // Add segment as node
  const addSegmentAsNode = useCallback((segment: Segment) => {
    addNode('document', { label: segment.name, color: segment.color });
  }, [addNode]);

  // Handle tool click
  const handleToolClick = useCallback((tool: ToolType) => {
    if (tool === 'document' || tool === 'text' || tool === 'image' || tool === 'group' || tool === 'codeblock' || tool === 'linkembed' || tool === 'markdown') {
      addNode(tool);
    } else {
      setActiveTool(tool);
    }
  }, [addNode]);

  // Open AI Modal
  const openAIModal = useCallback(() => {
    setShowAIModal(true);
  }, []);

  // Parse document content and generate diagram
  const parseContentForDiagram = useCallback((content: string, type: AIDiagramType): { nodes: Node[], edges: Edge[] } => {
    const lines = content.split('\n').filter(line => line.trim());
    const timestamp = Date.now();
    const generatedNodes: Node[] = [];
    const generatedEdges: Edge[] = [];

    if (type === 'structure') {
      // Parse headings for structure diagram
      const headings: { level: number; title: string; id: string }[] = [];

      lines.forEach((line, idx) => {
        const h1Match = line.match(/^#\s+(.+)$/);
        const h2Match = line.match(/^##\s+(.+)$/);
        const h3Match = line.match(/^###\s+(.+)$/);
        const h4Match = line.match(/^####\s+(.+)$/);

        if (h1Match) headings.push({ level: 1, title: h1Match[1], id: `h1-${idx}-${timestamp}` });
        else if (h2Match) headings.push({ level: 2, title: h2Match[1], id: `h2-${idx}-${timestamp}` });
        else if (h3Match) headings.push({ level: 3, title: h3Match[1], id: `h3-${idx}-${timestamp}` });
        else if (h4Match) headings.push({ level: 4, title: h4Match[1], id: `h4-${idx}-${timestamp}` });
      });

      // If no headings, extract key phrases
      if (headings.length === 0) {
        const sentences = content.split(/[.。！？!?]+/).filter(s => s.trim().length > 5).slice(0, 6);
        sentences.forEach((sentence, idx) => {
          const title = sentence.trim().slice(0, 30) + (sentence.length > 30 ? '...' : '');
          headings.push({ level: idx === 0 ? 1 : 2, title, id: `s-${idx}-${timestamp}` });
        });
      }

      // Create nodes with proper positioning
      const levelCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
      const levelColors = [colors.accent, colors.success, colors.warning, colors.info];

      headings.forEach((heading, idx) => {
        const levelIdx = heading.level - 1;
        const xOffset = (heading.level - 1) * 180;
        const yOffset = idx * 100;

        generatedNodes.push({
          id: heading.id,
          type: heading.level === 1 ? 'document' : 'text',
          position: { x: 150 + xOffset, y: 80 + yOffset },
          data: {
            label: heading.title,
            color: levelColors[levelIdx] || colors.accent
          },
        });

        levelCounts[heading.level]++;
      });

      // Create edges (parent-child relationships)
      for (let i = 1; i < headings.length; i++) {
        const current = headings[i];
        // Find parent (previous heading with lower level)
        for (let j = i - 1; j >= 0; j--) {
          if (headings[j].level < current.level) {
            generatedEdges.push({
              id: `e-${j}-${i}-${timestamp}`,
              source: headings[j].id,
              target: current.id,
              type: 'smoothstep',
              animated: false,
              style: { stroke: colors.accent, strokeWidth: 2 },
              markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent },
            });
            break;
          }
        }
      }

    } else if (type === 'flow') {
      // Parse for flow diagram - look for numbered steps, bullet points, or sequential content
      const steps: string[] = [];

      lines.forEach(line => {
        // Match numbered lists: 1. 2. 3. or 1) 2) 3)
        const numberedMatch = line.match(/^\d+[.)]\s*(.+)$/);
        // Match bullet points
        const bulletMatch = line.match(/^[-*•]\s*(.+)$/);
        // Match step indicators
        const stepMatch = line.match(/^(Step|步骤|第.步)\s*[:\d]*\s*(.+)$/i);

        if (numberedMatch) steps.push(numberedMatch[1]);
        else if (bulletMatch) steps.push(bulletMatch[1]);
        else if (stepMatch) steps.push(stepMatch[2] || stepMatch[1]);
      });

      // If no steps found, split by paragraphs
      if (steps.length === 0) {
        const paragraphs = content.split(/\n\n+/).filter(p => p.trim().length > 10).slice(0, 8);
        paragraphs.forEach(p => {
          const title = p.trim().split('\n')[0].slice(0, 40) + (p.length > 40 ? '...' : '');
          steps.push(title);
        });
      }

      // Create flow nodes
      steps.slice(0, 10).forEach((step, idx) => {
        const isStart = idx === 0;
        const isEnd = idx === steps.length - 1;

        generatedNodes.push({
          id: `flow-${idx}-${timestamp}`,
          type: 'document',
          position: { x: 350, y: 80 + idx * 100 },
          data: {
            label: step.slice(0, 50),
            color: isStart ? colors.success : isEnd ? colors.error : colors.accent,
          },
        });

        if (idx > 0) {
          generatedEdges.push({
            id: `fe-${idx}-${timestamp}`,
            source: `flow-${idx - 1}-${timestamp}`,
            target: `flow-${idx}-${timestamp}`,
            type: 'smoothstep',
            animated: true,
            style: { stroke: colors.accent, strokeWidth: 2 },
            markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent },
          });
        }
      });

    } else if (type === 'interaction') {
      // Parse for interaction diagram - look for actors, actions, responses
      const actors: Set<string> = new Set();
      const interactions: { from: string; to: string; action: string }[] = [];

      lines.forEach(line => {
        // Match patterns like "User -> System: action" or "A sends B message"
        const arrowMatch = line.match(/(.+?)\s*[-=]>\s*(.+?):\s*(.+)/);
        const sendsMatch = line.match(/(.+?)\s+(sends?|calls?|requests?|responds?)\s+(.+?)\s+(.+)/i);

        if (arrowMatch) {
          actors.add(arrowMatch[1].trim());
          actors.add(arrowMatch[2].trim());
          interactions.push({
            from: arrowMatch[1].trim(),
            to: arrowMatch[2].trim(),
            action: arrowMatch[3].trim(),
          });
        } else if (sendsMatch) {
          actors.add(sendsMatch[1].trim());
          actors.add(sendsMatch[3].trim());
          interactions.push({
            from: sendsMatch[1].trim(),
            to: sendsMatch[3].trim(),
            action: sendsMatch[4].trim(),
          });
        }
      });

      // If no interactions found, create default actors
      if (actors.size === 0) {
        actors.add('User');
        actors.add('System');
        actors.add('Database');
        interactions.push(
          { from: 'User', to: 'System', action: 'Request' },
          { from: 'System', to: 'Database', action: 'Query' },
          { from: 'Database', to: 'System', action: 'Response' },
          { from: 'System', to: 'User', action: 'Display' }
        );
      }

      // Create actor nodes
      const actorArray = Array.from(actors).slice(0, 6);
      const actorColors = [colors.accent, colors.success, colors.warning, colors.error, colors.info, '#A371F7'];

      actorArray.forEach((actor, idx) => {
        generatedNodes.push({
          id: `actor-${idx}-${timestamp}`,
          type: 'document',
          position: { x: 150 + idx * 200, y: 150 },
          data: { label: actor, color: actorColors[idx % actorColors.length] },
        });
      });

      // Create interaction edges
      interactions.slice(0, 10).forEach((interaction, idx) => {
        const fromIdx = actorArray.indexOf(interaction.from);
        const toIdx = actorArray.indexOf(interaction.to);

        if (fromIdx !== -1 && toIdx !== -1) {
          generatedEdges.push({
            id: `int-${idx}-${timestamp}`,
            source: `actor-${fromIdx}-${timestamp}`,
            target: `actor-${toIdx}-${timestamp}`,
            type: 'smooth',
            animated: true,
            label: interaction.action,
            style: { stroke: colors.accent, strokeWidth: 2 },
            markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent },
          });
        }
      });
    }

    return { nodes: generatedNodes, edges: generatedEdges };
  }, []);

  // AI Generate structure from document
  const generateFromAI = useCallback(async () => {
    if (!aiInputContent.trim()) {
      setShowAIModal(true);
      return;
    }

    setIsGenerating(true);
    setShowAIModal(false);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const { nodes: aiNodes, edges: aiEdges } = parseContentForDiagram(aiInputContent, aiDiagramType);

    if (aiNodes.length === 0) {
      // Fallback to default structure if parsing failed
      const timestamp = Date.now();
      aiNodes.push(
        { id: `ai-1-${timestamp}`, type: 'document', position: { x: 400, y: 100 }, data: { label: 'Document', color: colors.accent } },
        { id: `ai-2-${timestamp}`, type: 'text', position: { x: 250, y: 220 }, data: { label: 'Section 1', color: colors.success } },
        { id: `ai-3-${timestamp}`, type: 'text', position: { x: 550, y: 220 }, data: { label: 'Section 2', color: colors.warning } }
      );
      aiEdges.push(
        { id: `ae-1-${timestamp}`, source: `ai-1-${timestamp}`, target: `ai-2-${timestamp}`, type: 'smoothstep', animated: true, style: { stroke: colors.accent } },
        { id: `ae-2-${timestamp}`, source: `ai-1-${timestamp}`, target: `ai-3-${timestamp}`, type: 'smoothstep', animated: true, style: { stroke: colors.accent } }
      );
    }

    setNodes(aiNodes);
    setEdges(aiEdges);
    setShowTemplates(false);
    setCanvasName(`AI ${aiDiagramType.charAt(0).toUpperCase() + aiDiagramType.slice(1)} Diagram`);
    setIsGenerating(false);
    setAIInputContent('');
  }, [setNodes, setEdges, aiInputContent, aiDiagramType, parseContentForDiagram]);

  // Clear canvas
  const clearCanvas = useCallback(() => {
    setNodes([]);
    setEdges([]);
  }, [setNodes, setEdges]);

  // Export state
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Export as JSON
  const exportCanvas = useCallback(() => {
    const data = {
      name: canvasName,
      nodes,
      edges,
      createdAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${canvasName}.vspec.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  }, [canvasName, nodes, edges]);

  // Export as PNG
  const exportAsPng = useCallback(async () => {
    const flowElement = document.querySelector('.react-flow') as HTMLElement;
    if (!flowElement) return;

    try {
      // Use canvas API for simple export
      const { toPng } = await import('html-to-image');
      const dataUrl = await toPng(flowElement, {
        backgroundColor: colors.bgPrimary,
        quality: 1,
        pixelRatio: 2,
      });

      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${canvasName}.png`;
      a.click();
    } catch (error) {
      // Fallback: create a simple canvas export
      logger.debug('PNG export requires html-to-image package');
      alert('PNG export: Install html-to-image package for this feature');
    }
    setShowExportMenu(false);
  }, [canvasName]);

  // Export as SVG
  const exportAsSvg = useCallback(async () => {
    const flowElement = document.querySelector('.react-flow') as HTMLElement;
    if (!flowElement) return;

    try {
      const { toSvg } = await import('html-to-image');
      const dataUrl = await toSvg(flowElement, {
        backgroundColor: colors.bgPrimary,
      });

      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${canvasName}.svg`;
      a.click();
    } catch (error) {
      logger.debug('SVG export requires html-to-image package');
      alert('SVG export: Install html-to-image package for this feature');
    }
    setShowExportMenu(false);
  }, [canvasName]);

  // Export as Mermaid
  const exportAsMermaid = useCallback(() => {
    let mermaid = 'graph TD\n';

    // Add nodes
    nodes.forEach((node) => {
      const label = (node.data as { label?: string }).label || node.id;
      const shape = (node.data as { shape?: string }).shape;

      if (shape === 'diamond') {
        mermaid += `    ${node.id}{{"${label}"}}\n`;
      } else if (shape === 'rounded') {
        mermaid += `    ${node.id}("${label}")\n`;
      } else {
        mermaid += `    ${node.id}["${label}"]\n`;
      }
    });

    mermaid += '\n';

    // Add edges
    edges.forEach((edge) => {
      const label = edge.label ? `|${edge.label}|` : '';
      const arrow = edge.animated ? '==>' : '-->';
      mermaid += `    ${edge.source} ${arrow}${label} ${edge.target}\n`;
    });

    // Add styling
    mermaid += '\n    %% Styling\n';
    nodes.forEach((node) => {
      const nodeColor = (node.data as { color?: string }).color;
      if (nodeColor) {
        mermaid += `    style ${node.id} fill:${nodeColor}20,stroke:${nodeColor}\n`;
      }
    });

    const blob = new Blob([mermaid], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${canvasName}.mmd`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  }, [canvasName, nodes, edges]);

  // AI Auto-layout
  const autoLayoutNodes = useCallback(() => {
    if (nodes.length === 0) return;

    // Find root nodes (nodes with no incoming edges)
    const incomingEdges = new Map<string, number>();
    nodes.forEach(n => incomingEdges.set(n.id, 0));
    edges.forEach(e => {
      incomingEdges.set(e.target, (incomingEdges.get(e.target) || 0) + 1);
    });

    const rootNodes = nodes.filter(n => incomingEdges.get(n.id) === 0);
    const visited = new Set<string>();
    const levels = new Map<string, number>();

    // BFS to assign levels
    const queue: { id: string; level: number }[] = rootNodes.map(n => ({ id: n.id, level: 0 }));
    while (queue.length > 0) {
      const { id, level } = queue.shift()!;
      if (visited.has(id)) continue;
      visited.add(id);
      levels.set(id, level);

      // Find children
      edges
        .filter(e => e.source === id)
        .forEach(e => {
          if (!visited.has(e.target)) {
            queue.push({ id: e.target, level: level + 1 });
          }
        });
    }

    // Handle disconnected nodes
    nodes.forEach(n => {
      if (!levels.has(n.id)) {
        levels.set(n.id, 0);
      }
    });

    // Group nodes by level
    const levelGroups = new Map<number, string[]>();
    levels.forEach((level, id) => {
      if (!levelGroups.has(level)) {
        levelGroups.set(level, []);
      }
      levelGroups.get(level)!.push(id);
    });

    // Calculate positions
    const horizontalSpacing = 280;
    const verticalSpacing = 180;
    const startX = 100;
    const startY = 100;

    const newNodes = nodes.map(node => {
      const level = levels.get(node.id) || 0;
      const nodesInLevel = levelGroups.get(level) || [];
      const indexInLevel = nodesInLevel.indexOf(node.id);
      const totalInLevel = nodesInLevel.length;

      return {
        ...node,
        position: {
          x: startX + level * horizontalSpacing,
          y: startY + indexInLevel * verticalSpacing - ((totalInLevel - 1) * verticalSpacing) / 2 + 200,
        },
      };
    });

    setNodes(newNodes);
  }, [nodes, edges, setNodes]);

  // Default edge options
  const defaultEdgeOptions = useMemo(() => ({
    type: selectedEdgeStyle.type,
    animated: selectedEdgeStyle.animated,
    style: selectedEdgeStyle.style,
    markerEnd: { type: MarkerType.ArrowClosed, color: colors.accent },
  }), [selectedEdgeStyle]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: colors.bgPrimary,
      overflow: 'hidden',
      display: 'flex',
    }}>
      {/* Left Sidebar - Segments/Animations Panel */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 48 : 260 }}
        style={{
          height: '100%',
          background: colors.bgSecondary,
          borderRight: `1px solid ${colors.borderPrimary}`,
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        {/* Sidebar Header */}
        <div style={{
          height: '48px',
          borderBottom: `1px solid ${colors.borderPrimary}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'space-between',
          padding: sidebarCollapsed ? '0' : '0 12px',
        }}>
          {!sidebarCollapsed && (
            <Link
              to="/dashboard"
              style={{
                color: colors.textSecondary,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 500,
              }}
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </Link>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              border: 'none',
              background: 'transparent',
              color: colors.textSecondary,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={16} style={{ transform: sidebarCollapsed ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.2s' }} />
          </button>
        </div>

        {!sidebarCollapsed && (
          <>
            {/* Tab Switcher */}
            <div style={{
              display: 'flex',
              borderBottom: `1px solid ${colors.borderPrimary}`,
            }}>
              <button
                onClick={() => setSidebarTab('segments')}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: 'none',
                  background: sidebarTab === 'segments' ? colors.bgTertiary : 'transparent',
                  color: sidebarTab === 'segments' ? colors.textPrimary : colors.textSecondary,
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  borderBottom: sidebarTab === 'segments' ? `2px solid ${colors.accent}` : '2px solid transparent',
                }}
              >
                Segments
              </button>
              <button
                onClick={() => setSidebarTab('animations')}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: 'none',
                  background: sidebarTab === 'animations' ? colors.bgTertiary : 'transparent',
                  color: sidebarTab === 'animations' ? colors.textPrimary : colors.textSecondary,
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  borderBottom: sidebarTab === 'animations' ? `2px solid ${colors.accent}` : '2px solid transparent',
                }}
              >
                Animations
              </button>
            </div>

            {/* Search */}
            <div style={{ padding: '12px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                borderRadius: '8px',
                background: colors.bgTertiary,
                border: `1px solid ${colors.borderPrimary}`,
              }}>
                <Search size={14} color={colors.textMuted} />
                <input
                  type="text"
                  placeholder="Search segments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontSize: '13px',
                    color: colors.textPrimary,
                  }}
                />
              </div>
            </div>

            {/* Segments List */}
            <div style={{ flex: 1, overflow: 'auto', padding: '0 8px 12px' }}>
              {filteredSegments.map((segment) => (
                <div
                  key={segment.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    marginBottom: '2px',
                  }}
                >
                  {editingSegmentId === segment.id ? (
                    // Rename input
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px' }}>
                      {React.createElement(getSegmentIcon(segment.icon), {
                        size: 14,
                        style: { color: segment.color, flexShrink: 0 }
                      })}
                      <input
                        ref={editInputRef}
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onBlur={handleRenameSubmit}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleRenameSubmit();
                          if (e.key === 'Escape') {
                            setEditingSegmentId(null);
                            setEditingName('');
                          }
                        }}
                        style={{
                          flex: 1,
                          padding: '6px 8px',
                          borderRadius: '4px',
                          border: `1px solid ${colors.accent}`,
                          background: colors.bgTertiary,
                          color: colors.textPrimary,
                          fontSize: '13px',
                          fontWeight: 500,
                          outline: 'none',
                        }}
                      />
                    </div>
                  ) : (
                    // Normal segment button
                    <button
                      onClick={() => addSegmentAsNode(segment)}
                      onContextMenu={(e) => handleContextMenu(e, segment)}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('segment', JSON.stringify(segment));
                      }}
                      style={{
                        flex: 1,
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'transparent',
                        color: colors.textPrimary,
                        fontSize: '13px',
                        fontWeight: 500,
                        cursor: 'grab',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = colors.bgHover}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {React.createElement(getSegmentIcon(segment.icon), {
                          size: 14,
                          style: { color: segment.color }
                        })}
                        {segment.name}
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Context Menu */}
            <AnimatePresence>
              {contextMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.1 }}
                  style={{
                    position: 'fixed',
                    left: contextMenu.x,
                    top: contextMenu.y,
                    background: colors.bgTertiary,
                    border: `1px solid ${colors.borderPrimary}`,
                    borderRadius: '8px',
                    padding: '4px',
                    minWidth: '160px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                    zIndex: 9999,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Add to Canvas */}
                  <button
                    onClick={() => {
                      addSegmentAsNode(contextMenu.segment);
                      setContextMenu(null);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      border: 'none',
                      background: 'transparent',
                      color: colors.textPrimary,
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.bgHover}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <PlusCircle size={14} style={{ color: colors.textSecondary }} />
                    Add to Canvas
                  </button>

                  {/* Rename */}
                  <button
                    onClick={() => handleRename(contextMenu.segment)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      border: 'none',
                      background: 'transparent',
                      color: colors.textPrimary,
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.bgHover}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Edit3 size={14} style={{ color: colors.textSecondary }} />
                    Rename
                  </button>

                  {/* Duplicate */}
                  <button
                    onClick={() => handleDuplicate(contextMenu.segment)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      border: 'none',
                      background: 'transparent',
                      color: colors.textPrimary,
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.bgHover}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Copy size={14} style={{ color: colors.textSecondary }} />
                    Duplicate
                  </button>

                  {/* Change Color */}
                  <button
                    onClick={() => openColorPicker(contextMenu.segment)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      border: 'none',
                      background: 'transparent',
                      color: colors.textPrimary,
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.bgHover}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Palette size={14} style={{ color: colors.textSecondary }} />
                    Change Color
                  </button>

                  {/* Choose Icon */}
                  <button
                    onClick={() => openIconPicker(contextMenu.segment)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      border: 'none',
                      background: 'transparent',
                      color: colors.textPrimary,
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.bgHover}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Smile size={14} style={{ color: colors.textSecondary }} />
                    Choose Icon
                  </button>

                  {/* Divider */}
                  <div style={{ 
                    height: '1px', 
                    background: colors.borderPrimary, 
                    margin: '4px 0' 
                  }} />

                  {/* Delete */}
                  <button
                    onClick={() => handleDeleteSegment(contextMenu.segment.id)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      border: 'none',
                      background: 'transparent',
                      color: colors.error,
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.error + '15'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Icon Picker Panel */}
            <AnimatePresence>
              {iconPickerOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'fixed',
                    left: '280px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: colors.bgTertiary,
                    border: `1px solid ${colors.borderPrimary}`,
                    borderRadius: '12px',
                    padding: '12px',
                    width: '220px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    zIndex: 9999,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: colors.textSecondary,
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Choose Icon
                  </div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(6, 1fr)',
                    gap: '4px',
                  }}>
                    {segmentIcons.map((iconItem) => {
                      const IconComponent = iconItem.icon;
                      const currentSegment = segments.find(s => s.id === iconPickerOpen);
                      const isSelected = currentSegment?.icon === iconItem.id;
                      return (
                        <button
                          key={iconItem.id}
                          onClick={() => handleChangeIcon(iconPickerOpen, iconItem.id)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '6px',
                            border: isSelected ? `2px solid ${colors.accent}` : 'none',
                            background: isSelected ? colors.accentMuted : 'transparent',
                            color: isSelected ? colors.accent : colors.textSecondary,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.15s',
                          }}
                          onMouseEnter={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.background = colors.bgHover;
                              e.currentTarget.style.color = colors.textPrimary;
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.color = colors.textSecondary;
                            }
                          }}
                        >
                          <IconComponent size={16} />
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setIconPickerOpen(null)}
                    style={{
                      marginTop: '10px',
                      width: '100%',
                      padding: '6px',
                      borderRadius: '6px',
                      border: `1px solid ${colors.borderPrimary}`,
                      background: 'transparent',
                      color: colors.textSecondary,
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Color Picker Panel */}
            <AnimatePresence>
              {colorPickerOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'fixed',
                    left: '280px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: colors.bgTertiary,
                    border: `1px solid ${colors.borderPrimary}`,
                    borderRadius: '12px',
                    padding: '12px',
                    width: '200px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    zIndex: 9999,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: colors.textSecondary,
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Choose Color
                  </div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(6, 1fr)',
                    gap: '6px',
                  }}>
                    {[
                      '#6C63FF', '#6366F1', '#8B5CF6', '#A855F7',
                      '#EC4899', '#F43F5E', '#EF4444', '#F97316',
                      '#F59E0B', '#EAB308', '#84CC16', '#22C55E',
                      '#10B981', '#14B8A6', '#06B6D4', '#0EA5E9',
                      '#3B82F6', '#6B7280', '#1F2937', '#FFFFFF',
                    ].map((color) => {
                      const currentSegment = segments.find(s => s.id === colorPickerOpen);
                      const isSelected = currentSegment?.color === color;
                      return (
                        <button
                          key={color}
                          title={color}
                          aria-label={`Select color ${color}`}
                          onClick={() => handleChangeColor(colorPickerOpen, color)}
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid white' : color === '#FFFFFF' ? `1px solid ${colors.borderPrimary}` : 'none',
                            background: color,
                            cursor: 'pointer',
                            boxShadow: isSelected ? '0 0 0 2px rgba(124, 133, 237, 0.5)' : 'none',
                            transition: 'all 0.15s',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.1)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        />
                      );
                    })}
                  </div>
                  {/* Custom color input */}
                  <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${colors.borderPrimary}` }}>
                    <label style={{ fontSize: '11px', color: colors.textMuted, display: 'block', marginBottom: '6px' }}>
                      Custom Color
                    </label>
                    <input
                      type="color"
                      defaultValue={segments.find(s => s.id === colorPickerOpen)?.color || '#6C63FF'}
                      onChange={(e) => handleChangeColor(colorPickerOpen, e.target.value)}
                      style={{
                        width: '100%',
                        height: '32px',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        background: 'transparent',
                      }}
                    />
                  </div>
                  <button
                    onClick={() => setColorPickerOpen(null)}
                    style={{
                      marginTop: '10px',
                      width: '100%',
                      padding: '6px',
                      borderRadius: '6px',
                      border: `1px solid ${colors.borderPrimary}`,
                      background: 'transparent',
                      color: colors.textSecondary,
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Add Segment Button */}
            <div style={{ padding: '12px', borderTop: `1px solid ${colors.borderPrimary}` }}>
              <button
                onClick={() => {
                  const newSegment: Segment = {
                    id: `seg-${Date.now()}`,
                    name: `State ${segments.length + 1}`,
                    type: 'state',
                    color: colors.nodeColors[segments.length % colors.nodeColors.length],
                  };
                  setSegments([...segments, newSegment]);
                }}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: `1px dashed ${colors.borderPrimary}`,
                  background: 'transparent',
                  color: colors.textSecondary,
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.accent;
                  e.currentTarget.style.color = colors.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.borderPrimary;
                  e.currentTarget.style.color = colors.textSecondary;
                }}
              >
                <Plus size={14} />
                Add Segment
              </button>
            </div>
          </>
        )}
      </motion.aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header Bar */}
        <header style={{
          height: '48px',
          background: colors.bgSecondary,
          borderBottom: `1px solid ${colors.borderPrimary}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          flexShrink: 0,
        }}>
          {/* Left: Canvas Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input
              type="text"
              value={canvasName}
              onChange={(e) => setCanvasName(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                fontSize: '14px',
                fontWeight: 600,
                color: colors.textPrimary,
                outline: 'none',
                minWidth: '150px',
              }}
            />
          </div>

          {/* Center: Playback Controls (for animations tab) */}
          {sidebarTab === 'animations' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DarkButton
                icon={isPlaying ? <Pause size={14} /> : <Play size={14} />}
                onClick={() => setIsPlaying(!isPlaying)}
                active={isPlaying}
              />
            </div>
          )}

          {/* Right: Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Auto Layout Button */}
            <DarkButton
              icon={<Layout size={16} />}
              onClick={autoLayoutNodes}
              tooltip="Auto Layout"
            />

            {/* Export Dropdown */}
            <div style={{ position: 'relative' }}>
              <DarkButton
                icon={<Download size={16} />}
                onClick={() => setShowExportMenu(!showExportMenu)}
                tooltip="Export"
                active={showExportMenu}
              />
              <AnimatePresence>
                {showExportMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '8px',
                      background: colors.bgSecondary,
                      borderRadius: '8px',
                      border: `1px solid ${colors.borderPrimary}`,
                      padding: '4px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                      minWidth: '160px',
                      zIndex: 100,
                    }}
                  >
                    <button
                      onClick={exportCanvas}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        padding: '10px 12px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '4px',
                        color: colors.textPrimary,
                        fontSize: '13px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <FileText size={16} color={colors.textSecondary} />
                      JSON (.vspec)
                    </button>
                    <button
                      onClick={exportAsPng}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        padding: '10px 12px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '4px',
                        color: colors.textPrimary,
                        fontSize: '13px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <Image size={16} color={colors.textSecondary} />
                      PNG Image
                    </button>
                    <button
                      onClick={exportAsSvg}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        padding: '10px 12px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '4px',
                        color: colors.textPrimary,
                        fontSize: '13px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <Code size={16} color={colors.textSecondary} />
                      SVG Vector
                    </button>
                    <div style={{ height: '1px', background: colors.borderPrimary, margin: '4px 0' }} />
                    <button
                      onClick={exportAsMermaid}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        padding: '10px 12px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '4px',
                        color: colors.textPrimary,
                        fontSize: '13px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <GitBranch size={16} color={colors.textSecondary} />
                      Mermaid (.mmd)
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <DarkButton 
              icon={<Upload size={16} />} 
              onClick={() => {
                // Trigger file input for import
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.json,.vspec';
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      try {
                        const data = JSON.parse(event.target?.result as string);
                        if (data.nodes) setNodes(data.nodes);
                        if (data.edges) setEdges(data.edges);
                      } catch (err) {
                        logger.error('Import failed:', err);
                      }
                    };
                    reader.readAsText(file);
                  }
                };
                input.click();
              }} 
              tooltip="Import" 
            />
            <div style={{ width: '1px', height: '20px', background: colors.borderPrimary, margin: '0 4px' }} />
            <button
              onClick={() => {
                // Export as JSON and save
                const data = { nodes, edges, timestamp: new Date().toISOString() };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `canvas-${Date.now()}.vspec`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: 'none',
                background: `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`,
                color: 'white',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Save size={14} />
              Save
            </button>
          </div>
        </header>

        {/* Canvas Area */}
        <div 
          ref={reactFlowWrapper} 
          style={{ flex: 1, position: 'relative' }}
          onMouseEnter={() => setIsCanvasHovered(true)}
          onMouseLeave={() => setIsCanvasHovered(false)}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            connectionMode={ConnectionMode.Loose}
            fitView
            snapToGrid
            snapGrid={[20, 20]}
            minZoom={0.1}
            maxZoom={4}
            panOnDrag={activeTool === 'hand'}
            selectionOnDrag={activeTool === 'select'}
            style={{ background: colors.bgPrimary }}
            onDrop={(e) => {
              e.preventDefault();
              const segmentData = e.dataTransfer.getData('segment');
              if (segmentData) {
                const segment = JSON.parse(segmentData) as Segment;
                const bounds = reactFlowWrapper.current?.getBoundingClientRect();
                if (bounds) {
                  const position = {
                    x: e.clientX - bounds.left - (sidebarCollapsed ? 48 : 260),
                    y: e.clientY - bounds.top - 48,
                  };
                  const newNode: Node = {
                    id: `node-${Date.now()}`,
                    type: 'document',
                    position,
                    data: { label: segment.name, color: segment.color },
                  };
                  setNodes((nds) => [...nds, newNode]);
                }
              }
            }}
            onDragOver={(e) => e.preventDefault()}
          >
            {/* Professional Grid Background - Only show on hover */}
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              color={colors.borderSecondary}
              style={{
                opacity: isCanvasHovered ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }}
            />

            {/* Secondary grid lines - Only show on hover */}
            <svg style={{ 
              position: 'absolute', 
              width: '100%', 
              height: '100%', 
              pointerEvents: 'none',
              opacity: isCanvasHovered ? 0.3 : 0,
              transition: 'opacity 0.3s ease',
            }}>
              <defs>
                <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                  <path d="M 100 0 L 0 0 0 100" fill="none" stroke={colors.borderSecondary} strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Zoom Controls */}
            <ZoomControls showHelpPanel={showHelpPanel} setShowHelpPanel={setShowHelpPanel} />

            {/* Keyboard Shortcuts Help Panel */}
            <AnimatePresence>
              {showHelpPanel && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute',
                    right: '70px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: colors.bgSecondary,
                    border: `1px solid ${colors.borderPrimary}`,
                    borderRadius: '12px',
                    padding: '16px',
                    minWidth: '280px',
                    maxHeight: '70vh',
                    overflow: 'auto',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    zIndex: 1000,
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '12px',
                    paddingBottom: '12px',
                    borderBottom: `1px solid ${colors.borderPrimary}`,
                  }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: colors.textPrimary }}>Keyboard Shortcuts</span>
                    <button
                      onClick={() => setShowHelpPanel(false)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: colors.textMuted,
                        cursor: 'pointer',
                        padding: '4px',
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                  
                  {/* Shortcuts List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { action: 'Pan Canvas', keys: ['Space', 'Drag'] },
                      { action: 'Zoom', keys: ['Ctrl', 'Scroll'] },
                      { action: 'Select All', keys: ['Ctrl', 'A'] },
                      { action: 'Multi Select', keys: ['Shift', 'Click'] },
                      { action: 'Delete', keys: ['Backspace'] },
                      { action: 'Undo', keys: ['Ctrl', 'Z'] },
                      { action: 'Redo', keys: ['Ctrl', 'Shift', 'Z'] },
                      { action: 'Fit View', keys: ['Shift', '1'] },
                      { action: 'Move Node', keys: ['↑', '↓', '←', '→'] },
                      { action: 'Fast Move', keys: ['Shift', 'Arrow'] },
                      { action: 'Select Node', keys: ['Enter'] },
                      { action: 'Deselect', keys: ['Escape'] },
                    ].map((shortcut, index) => (
                      <div
                        key={index}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '6px 0',
                        }}
                      >
                        <span style={{ fontSize: '13px', color: colors.textSecondary }}>
                          {shortcut.action}
                        </span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {shortcut.keys.map((key, keyIndex) => (
                            <span
                              key={keyIndex}
                              style={{
                                padding: '3px 8px',
                                borderRadius: '4px',
                                background: colors.bgTertiary,
                                border: `1px solid ${colors.borderPrimary}`,
                                fontSize: '11px',
                                fontWeight: 500,
                                color: colors.textPrimary,
                                fontFamily: 'monospace',
                              }}
                            >
                              {key}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* MiniMap */}
            <MiniMap
              position="bottom-left"
              nodeColor={(node) => (node.data?.color as string) || colors.accent}
              maskColor="rgba(0, 0, 0, 0.6)"
              style={{
                background: colors.bgSecondary,
                borderRadius: '8px',
                border: `1px solid ${colors.borderPrimary}`,
                marginBottom: '80px',
                marginLeft: '16px',
              }}
              pannable
              zoomable
            />
          </ReactFlow>
        </div>

        {/* Bottom Toolbar */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 100,
          marginLeft: sidebarCollapsed ? '24px' : '130px',
        }}>
          {/* Main Tools */}
          <div style={{
            background: colors.bgSecondary,
            borderRadius: '10px',
            border: `1px solid ${colors.borderPrimary}`,
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          }}>
            <DarkToolButton
              icon={<MousePointer size={18} />}
              label="Select"
              active={activeTool === 'select'}
              onClick={() => handleToolClick('select')}
            />
            <DarkToolButton
              icon={<Hand size={18} />}
              label="Pan"
              active={activeTool === 'hand'}
              onClick={() => handleToolClick('hand')}
            />

            <DarkToolDivider />

            <DarkToolButton
              icon={<FileText size={18} />}
              label="Document"
              onClick={() => handleToolClick('document')}
            />
            <DarkToolButton
              icon={<Type size={18} />}
              label="Text"
              onClick={() => handleToolClick('text')}
            />
            <DarkToolButton
              icon={<Image size={18} />}
              label="Image"
              onClick={() => handleToolClick('image')}
            />
            <DarkToolButton
              icon={<Layers size={18} />}
              label="Group"
              onClick={() => handleToolClick('group')}
            />

            <DarkToolDivider />

            <DarkToolButton
              icon={<Code size={18} />}
              label="Code"
              onClick={() => handleToolClick('codeblock')}
            />
            <DarkToolButton
              icon={<Link2 size={18} />}
              label="Link"
              onClick={() => handleToolClick('linkembed')}
            />
            <DarkToolButton
              icon={<MessageSquare size={18} />}
              label="Note"
              onClick={() => handleToolClick('markdown')}
            />

            <DarkToolDivider />

            {/* Edge Style Selector */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowEdgePanel(!showEdgePanel)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: showEdgePanel ? colors.accentMuted : 'transparent',
                  color: showEdgePanel ? colors.accent : colors.textSecondary,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {selectedEdgeStyle.preview}
                <ChevronDown size={14} />
              </button>

              {/* Edge Style Dropdown */}
              <AnimatePresence>
                {showEdgePanel && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    style={{
                      position: 'absolute',
                      bottom: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      marginBottom: '8px',
                      background: colors.bgSecondary,
                      borderRadius: '8px',
                      border: `1px solid ${colors.borderPrimary}`,
                      padding: '4px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                      minWidth: '140px',
                    }}
                  >
                    {edgeStyles.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => {
                          setSelectedEdgeStyle(style);
                          setShowEdgePanel(false);
                        }}
                        style={{
                          width: '100%',
                          padding: '8px 10px',
                          borderRadius: '6px',
                          border: 'none',
                          background: selectedEdgeStyle.id === style.id ? colors.accentMuted : 'transparent',
                          color: selectedEdgeStyle.id === style.id ? colors.accent : colors.textSecondary,
                          fontSize: '13px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                        }}
                      >
                        {style.preview}
                        <span>{style.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* AI Generate Button */}
          <button
            onClick={openAIModal}
            disabled={isGenerating}
            style={{
              padding: '10px 16px',
              borderRadius: '10px',
              border: 'none',
              background: `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`,
              color: 'white',
              fontSize: '13px',
              fontWeight: 600,
              cursor: isGenerating ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: `0 4px 20px ${colors.accentMuted}`,
              opacity: isGenerating ? 0.7 : 1,
            }}
          >
            {isGenerating ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Sparkles size={16} />
            )}
            AI Generate
          </button>

          {/* Settings & More */}
          <div style={{
            background: colors.bgSecondary,
            borderRadius: '10px',
            border: `1px solid ${colors.borderPrimary}`,
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          }}>
            <DarkToolButton
              icon={<Layout size={18} />}
              label="Templates"
              onClick={() => setShowTemplates(true)}
            />
            <DarkToolButton
              icon={<Trash2 size={18} />}
              label="Clear"
              danger
              onClick={clearCanvas}
            />
          </div>
        </div>
      </div>

      {/* Template Selector Modal */}
      <AnimatePresence>
        {showTemplates && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 200,
            }}
            onClick={() => nodes.length > 0 && setShowTemplates(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: colors.bgSecondary,
                borderRadius: '16px',
                border: `1px solid ${colors.borderPrimary}`,
                padding: '24px',
                maxWidth: '680px',
                width: '90%',
                maxHeight: '80vh',
                overflow: 'auto',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: 700, color: colors.textPrimary, marginBottom: '4px' }}>
                    Choose Template
                  </h2>
                  <p style={{ fontSize: '14px', color: colors.textSecondary }}>
                    Start with a template or let AI generate structure
                  </p>
                </div>
                {nodes.length > 0 && (
                  <button
                    onClick={() => setShowTemplates(false)}
                    style={{
                      padding: '8px',
                      borderRadius: '6px',
                      border: 'none',
                      background: colors.bgTertiary,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={18} color={colors.textSecondary} />
                  </button>
                )}
              </div>

              {/* AI Generate Button */}
              <button
                onClick={() => { setShowTemplates(false); openAIModal(); }}
                disabled={isGenerating}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: `1px solid ${colors.borderPrimary}`,
                  background: colors.bgTertiary,
                  cursor: isGenerating ? 'not-allowed' : 'pointer',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.accent;
                  e.currentTarget.style.background = colors.bgHover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.borderPrimary;
                  e.currentTarget.style.background = colors.bgTertiary;
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {isGenerating ? (
                    <Loader2 size={22} color="white" className="animate-spin" />
                  ) : (
                    <Sparkles size={22} color="white" />
                  )}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '15px', fontWeight: 600, color: colors.textPrimary }}>
                      {isGenerating ? 'Generating...' : 'AI Diagram Generator'}
                    </span>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`,
                      color: 'white',
                    }}>
                      PRO
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: colors.textSecondary, marginTop: '2px' }}>
                    Paste document to generate structure, flow, or interaction diagrams
                  </div>
                </div>
              </button>

              {/* Template Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                gap: '10px',
              }}>
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => applyTemplate(template)}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      border: `1px solid ${colors.borderPrimary}`,
                      background: colors.bgTertiary,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = colors.accent;
                      e.currentTarget.style.background = colors.bgHover;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = colors.borderPrimary;
                      e.currentTarget.style.background = colors.bgTertiary;
                    }}
                  >
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: colors.accentMuted,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: colors.accent,
                      marginBottom: '10px',
                    }}>
                      {template.icon}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: colors.textPrimary, marginBottom: '4px' }}>
                      {template.name}
                    </div>
                    <div style={{ fontSize: '12px', color: colors.textMuted, lineHeight: 1.4 }}>
                      {template.description}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Generation Modal */}
      <AnimatePresence>
        {showAIModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 250,
            }}
            onClick={() => setShowAIModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: colors.bgSecondary,
                borderRadius: '16px',
                border: `1px solid ${colors.borderPrimary}`,
                padding: '24px',
                maxWidth: '600px',
                width: '90%',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Sparkles size={20} color="white" />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '18px', fontWeight: 700, color: colors.textPrimary, marginBottom: '2px' }}>
                      AI Diagram Generator
                    </h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '12px', color: colors.textSecondary }}>
                        Paste your document to generate diagrams
                      </span>
                      <span style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        padding: '2px 6px',
                        borderRadius: '4px',
                        background: `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`,
                        color: 'white',
                      }}>
                        PRO
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowAIModal(false)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    border: 'none',
                    background: colors.bgTertiary,
                    color: colors.textSecondary,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Diagram Type Selection */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: colors.textSecondary, marginBottom: '8px', display: 'block' }}>
                  Diagram Type
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { type: 'structure' as AIDiagramType, label: 'Structure', icon: <Layout size={16} />, desc: 'Document outline' },
                    { type: 'flow' as AIDiagramType, label: 'Flow', icon: <Workflow size={16} />, desc: 'Process steps' },
                    { type: 'interaction' as AIDiagramType, label: 'Interaction', icon: <Users size={16} />, desc: 'Actor relationships' },
                  ].map((item) => (
                    <button
                      key={item.type}
                      onClick={() => setAIDiagramType(item.type)}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '10px',
                        border: `2px solid ${aiDiagramType === item.type ? colors.accent : colors.borderPrimary}`,
                        background: aiDiagramType === item.type ? colors.accentMuted : colors.bgTertiary,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ color: aiDiagramType === item.type ? colors.accent : colors.textSecondary }}>
                          {item.icon}
                        </span>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: colors.textPrimary }}>
                          {item.label}
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', color: colors.textMuted }}>
                        {item.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Content Input */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: colors.textSecondary, marginBottom: '8px', display: 'block' }}>
                  Document Content
                </label>
                <textarea
                  value={aiInputContent}
                  onChange={(e) => setAIInputContent(e.target.value)}
                  placeholder={`Paste your document here...\n\nFor Structure: Use Markdown headings (# ## ###)\nFor Flow: Use numbered lists or bullet points\nFor Interaction: Use "Actor -> Target: Action" format`}
                  style={{
                    width: '100%',
                    height: '200px',
                    padding: '14px',
                    borderRadius: '10px',
                    border: `1px solid ${colors.borderPrimary}`,
                    background: colors.bgTertiary,
                    color: colors.textPrimary,
                    fontSize: '14px',
                    fontFamily: 'ui-monospace, monospace',
                    resize: 'vertical',
                    outline: 'none',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.accent;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = colors.borderPrimary;
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                  <span style={{ fontSize: '12px', color: colors.textMuted }}>
                    {aiInputContent.length} characters
                  </span>
                  <span style={{ fontSize: '12px', color: colors.textMuted }}>
                    ~{Math.ceil(aiInputContent.length / 4)} tokens
                  </span>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateFromAI}
                disabled={!aiInputContent.trim() || isGenerating}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '10px',
                  border: 'none',
                  background: aiInputContent.trim()
                    ? `linear-gradient(135deg, ${colors.accent} 0%, #6366F1 100%)`
                    : colors.bgTertiary,
                  color: aiInputContent.trim() ? 'white' : colors.textMuted,
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: aiInputContent.trim() && !isGenerating ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: aiInputContent.trim() ? `0 4px 20px ${colors.accentMuted}` : 'none',
                }}
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Generating Diagram...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Generate {aiDiagramType.charAt(0).toUpperCase() + aiDiagramType.slice(1)} Diagram
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Dark Theme Button Components
function DarkButton({
  icon,
  onClick,
  tooltip,
  active,
}: {
  icon: React.ReactNode;
  onClick: () => void;
  tooltip?: string;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={tooltip}
      style={{
        width: '32px',
        height: '32px',
        borderRadius: '6px',
        border: 'none',
        background: active ? colors.accentMuted : 'transparent',
        color: active ? colors.accent : colors.textSecondary,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = colors.bgHover;
          e.currentTarget.style.color = colors.textPrimary;
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = colors.textSecondary;
        }
      }}
    >
      {icon}
    </button>
  );
}

function DarkToolButton({
  icon,
  label,
  onClick,
  active,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  active?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      style={{
        width: '36px',
        height: '36px',
        borderRadius: '6px',
        border: 'none',
        background: active ? colors.accentMuted : 'transparent',
        color: active ? colors.accent : danger ? colors.error : colors.textSecondary,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = danger ? `${colors.error}20` : colors.bgHover;
          e.currentTarget.style.color = danger ? colors.error : colors.textPrimary;
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = danger ? colors.error : colors.textSecondary;
        }
      }}
    >
      {icon}
    </button>
  );
}

function DarkToolDivider() {
  return (
    <div style={{
      width: '1px',
      height: '20px',
      background: colors.borderPrimary,
      margin: '0 4px'
    }} />
  );
}

function DarkMiniButton({
  icon,
  tooltip,
  onClick,
}: {
  icon: React.ReactNode;
  tooltip: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      title={tooltip}
      style={{
        width: '32px',
        height: '32px',
        borderRadius: '6px',
        border: 'none',
        background: 'transparent',
        color: colors.textSecondary,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = colors.bgHover;
        e.currentTarget.style.color = colors.textPrimary;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.color = colors.textSecondary;
      }}
    >
      {icon}
    </button>
  );
}
