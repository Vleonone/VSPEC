/**
 * Velon Ecosystem Flow Diagram
 * Interactive architecture visualization with animations
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';

interface FlowNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  isHighlight?: boolean;
  icon?: boolean;
}

interface FlowConnection {
  from: string;
  to: string;
  type?: 'straight' | 'curved';
  curve?: { cx: number, cy: number };
}

export default function VelonEcosystemFlow() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes: FlowNode[] = [
    { id: 'human', label: 'Human Identity & Behavior', x: 50, y: 5 },
    { id: 'vdid', label: 'VDID Protocol', x: 50, y: 15 },
    { id: 'vscore', label: 'V-Score Reputation', x: 50, y: 25 },
    { id: 'velon', label: 'Velon Financial Operating System', x: 50, y: 40, isHighlight: true, icon: true },
    { id: 'rtpx', label: 'RTPX Engine', sublabel: 'Rtpx.io', x: 50, y: 55 },
    { id: 'behavior', label: 'Behavioral Data', x: 50, y: 65 },
    { id: 'apps', label: 'Applications & Ecosystem', x: 50, y: 75 },
    { id: 'velgoo', label: 'VELGOO Wallet', sublabel: 'Velgoo.cc', x: 15, y: 55 },
    { id: 'payments', label: 'Payments', x: 15, y: 65 },
    { id: 'vwork', label: 'Velon | Work space', x: 85, y: 55 },
    { id: 'energy', label: 'Energy', x: 85, y: 65 },
    { id: 'vspec', label: 'VSPEC APP | DOCS', x: 85, y: 50 },
  ];

  const connections: FlowConnection[] = [
    { from: 'human', to: 'vdid' },
    { from: 'vdid', to: 'vscore' },
    { from: 'vscore', to: 'velon' },
    { from: 'velon', to: 'rtpx' },
    { from: 'velon', to: 'velgoo', type: 'curved' },
    { from: 'velon', to: 'vwork', type: 'curved' },
    { from: 'rtpx', to: 'behavior' },
    { from: 'behavior', to: 'apps' },
    { from: 'velgoo', to: 'payments' },
    { from: 'vwork', to: 'energy' },
    { from: 'vspec', to: 'vwork' },
  ];

  const renderConnection = (conn: FlowConnection, index: number) => {
    const fromNode = nodes.find(n => n.id === conn.from);
    const toNode = nodes.find(n => n.id === conn.to);
    
    if (!fromNode || !toNode) return null;

    const isActive = hoveredNode === conn.from || hoveredNode === conn.to;

    if (conn.type === 'curved') {
      const midX = (fromNode.x + toNode.x) / 2;
      const controlOffset = Math.abs(fromNode.x - toNode.x) * 0.3;
      
      return (
        <motion.path
          key={`conn-${index}`}
          d={`M ${fromNode.x} ${fromNode.y + 4} Q ${midX} ${fromNode.y + controlOffset} ${toNode.x} ${toNode.y - 1}`}
          stroke={isActive ? '#7C85ED' : '#4A5568'}
          strokeWidth={isActive ? 2 : 1}
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: 1, 
            opacity: isActive ? 0.8 : 0.4,
            strokeWidth: isActive ? 2 : 1
          }}
          transition={{ 
            duration: 1.5, 
            delay: index * 0.1,
            pathLength: { duration: 1.5, ease: "easeInOut" }
          }}
          strokeDasharray="4 4"
        />
      );
    }

    return (
      <motion.line
        key={`conn-${index}`}
        x1={fromNode.x}
        y1={fromNode.y + 4}
        x2={toNode.x}
        y2={toNode.y - 1}
        stroke={isActive ? '#7C85ED' : '#4A5568'}
        strokeWidth={isActive ? 2 : 1}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ 
          pathLength: 1, 
          opacity: isActive ? 0.8 : 0.4,
          strokeWidth: isActive ? 2 : 1
        }}
        transition={{ 
          duration: 1.5, 
          delay: index * 0.1 
        }}
      />
    );
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '900px',
      margin: '0 auto',
      padding: '48px 24px',
      background: '#1A202C',
      borderRadius: '16px',
      border: '1px solid #2D3748',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Flow animation styles */}
      <style>{`
        /* Velon Ecosystem linear flow animation CSS */
        .connections-svg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 5;
        }

        .flow-line {
          stroke-dasharray: 8 12;
          animation: flowDash 1.5s linear infinite;
        }

        @keyframes flowDash {
          to {
            stroke-dashoffset: -40;
          }
        }

        .flow-line-reverse {
          stroke-dasharray: 8 12;
          animation: flowDashReverse 1.5s linear infinite;
        }

        @keyframes flowDashReverse {
          to {
            stroke-dashoffset: 40;
          }
        }

        .glow-line {
          filter: url(#lineGlow);
        }
      `}</style>

      {/* Background grid pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle, #2D3748 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        opacity: 0.2,
        pointerEvents: 'none'
      }} />

      <svg
        viewBox="0 0 100 80"
        style={{
          width: '100%',
          height: 'auto',
          minHeight: '500px'
        }}
      >
        <defs>
          {/* Vertical gradient */}
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8A2BE2" stopOpacity="0.2"/>
            <stop offset="50%" stopColor="#8A2BE2" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.2"/>
          </linearGradient>
          
          {/* Horizontal gradient */}
          <linearGradient id="flowGradientH" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A2BE2" stopOpacity="0.6"/>
            <stop offset="50%" stopColor="#8A2BE2" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.6"/>
          </linearGradient>

          {/* Glow filter */}
          <filter id="lineGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Bottom glow static lines */}
        <g style={{ opacity: 0.3, filter: 'url(#lineGlow)' }}>
          {connections.map((conn, index) => {
            const sourceNode = nodes.find(n => n.id === conn.from);
            const targetNode = nodes.find(n => n.id === conn.to);
            if (!sourceNode || !targetNode) return null;

            if (conn.type === 'curved') {
              const midX = (sourceNode.x + targetNode.x) / 2;
              const controlOffset = Math.abs(sourceNode.x - targetNode.x) * 0.3;
              return (
                <path
                  key={`glow-${index}`}
                  d={`M ${sourceNode.x} ${sourceNode.y + 2} Q ${midX} ${sourceNode.y + controlOffset} ${targetNode.x} ${targetNode.y - 2}`}
                  stroke="#8A2BE2"
                  strokeWidth="0.4"
                  fill="none"
                />
              );
            }

            return (
              <path
                key={`glow-${index}`}
                d={`M ${sourceNode.x} ${sourceNode.y + 2} L ${targetNode.x} ${targetNode.y - 2}`}
                stroke="#8A2BE2"
                strokeWidth="0.4"
                fill="none"
              />
            );
          })}
        </g>

        {/* Flow lines */}
        <g fill="none" style={{ strokeWidth: 0.2, strokeLinecap: 'round' }}>
          {connections.map((conn, index) => {
            const sourceNode = nodes.find(n => n.id === conn.from);
            const targetNode = nodes.find(n => n.id === conn.to);
            if (!sourceNode || !targetNode) return null;

            const isVerticalish = Math.abs(targetNode.y - sourceNode.y) > Math.abs(targetNode.x - sourceNode.x);
            const gradient = isVerticalish ? "url(#flowGradient)" : "url(#flowGradientH)";

            if (conn.type === 'curved') {
              const midX = (sourceNode.x + targetNode.x) / 2;
              const controlOffset = Math.abs(sourceNode.x - targetNode.x) * 0.3;
              return (
                <path
                  key={`flow-${index}`}
                  d={`M ${sourceNode.x} ${sourceNode.y + 2} Q ${midX} ${sourceNode.y + controlOffset} ${targetNode.x} ${targetNode.y - 2}`}
                  stroke={gradient}
                  className="flow-line"
                  style={{ animationDelay: `${-index * 0.2}s` }}
                />
              );
            }

            return (
              <path
                key={`flow-${index}`}
                d={`M ${sourceNode.x} ${sourceNode.y + 2} L ${targetNode.x} ${targetNode.y - 2}`}
                stroke={gradient}
                className="flow-line"
                style={{ animationDelay: `${-index * 0.2}s` }}
              />
            );
          })}
        </g>

        {/* Render nodes */}
        {nodes.map((node, index) => (
          <g key={node.id}>
            {/* Node box */}
            <motion.rect
              x={node.x - (node.isHighlight ? 12 : 8)}
              y={node.y - 2}
              width={node.isHighlight ? 24 : 16}
              height={4}
              rx={0.5}
              fill={node.isHighlight ? '#7C85ED' : 'rgba(0, 0, 0, 0)'}
              stroke={hoveredNode === node.id ? '#7C85ED' : (node.isHighlight ? '#7C85ED' : '#4A5568')}
              strokeWidth={hoveredNode === node.id ? 0.3 : 0.15}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: hoveredNode === node.id ? 1.05 : 1,
                fill: node.isHighlight ? '#7C85ED' : (hoveredNode === node.id ? '#2D3748' : 'rgba(0, 0, 0, 0)')
              }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                scale: { duration: 0.3 }
              }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer' }}
            />

            {/* Icon for highlighted node */}
            {node.icon && (
              <g>
                <motion.circle
                  cx={node.x - 14}
                  cy={node.y}
                  r={1.5}
                  fill="#5A67D8"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                />
                <motion.path
                  d={`M ${node.x - 14.5} ${node.y - 0.5} L ${node.x - 13.5} ${node.y + 0.5} M ${node.x - 14.5} ${node.y + 0.5} L ${node.x - 13.5} ${node.y - 0.5}`}
                  stroke="white"
                  strokeWidth={0.2}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
                />
              </g>
            )}

            {/* Label */}
            <motion.text
              x={node.x}
              y={node.y + 0.3}
              textAnchor="middle"
              fill={node.isHighlight ? 'white' : '#E2E8F0'}
              fontSize={node.isHighlight ? 1.2 : 0.9}
              fontWeight={node.isHighlight ? 600 : 500}
              fontFamily="Space Grotesk, sans-serif"
              initial={{ opacity: 0, y: node.y - 1 }}
              animate={{ 
                opacity: hoveredNode === node.id ? 1 : (node.isHighlight ? 1 : 0.85),
                y: node.y + 0.3,
                fontSize: hoveredNode === node.id ? (node.isHighlight ? 1.3 : 1) : (node.isHighlight ? 1.2 : 0.9)
              }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer' }}
            >
              {node.label}
            </motion.text>

            {/* Sublabel */}
            {node.sublabel && (
              <motion.text
                x={node.x}
                y={node.y + 1.8}
                textAnchor="middle"
                fill="#718096"
                fontSize={0.7}
                fontWeight={400}
                fontFamily="Space Grotesk, sans-serif"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredNode === node.id ? 1 : 0.6 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ cursor: 'pointer' }}
              >
                {node.sublabel}
              </motion.text>
            )}
          </g>
        ))}
      </svg>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        style={{
          marginTop: '24px',
          textAlign: 'center',
          color: '#A0AEC0',
          fontSize: '12px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 500
        }}
      >
        Hover over nodes to highlight connections
      </motion.div>
    </div>
  );
}