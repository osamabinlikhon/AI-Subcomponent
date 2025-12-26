import React from 'react';
import { cn } from '../index';

// Canvas Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): ReactFlow canvas for workflow visualizations

export interface CanvasProps {
  nodes: Array<{
    id: string;
    type?: string;
    position: { x: number; y: number };
    data?: Record<string, unknown>;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    type?: string;
    animated?: boolean;
    label?: string;
  }>;
  onNodeClick?: (nodeId: string) => void;
  onEdgeClick?: (edgeId: string) => void;
  onConnect?: (source: string, target: string) => void;
  className?: string;
  children?: React.ReactNode;
}

// Simple Canvas placeholder - in production, integrate with ReactFlow
export function Canvas({
  nodes,
  edges,
  onNodeClick,
  onEdgeClick,
  onConnect,
  className,
  children,
}: CanvasProps) {
  // This is a placeholder - real implementation would use ReactFlow
  return (
    <div
      className={cn(
        'relative w-full h-96 border border-gray-200 rounded-lg overflow-hidden bg-gray-50',
        className
      )}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Nodes */}
      {nodes.map((node) => (
        <div
          key={node.id}
          className={cn(
            'absolute p-3 bg-white border-2 border-gray-200 rounded-lg shadow-sm cursor-pointer',
            'hover:border-[#1677ff] hover:shadow-md transition-all'
          )}
          style={{
            left: node.position.x,
            top: node.position.y,
            minWidth: '120px',
          }}
          onClick={() => onNodeClick?.(node.id)}
        >
          <div className="text-sm font-medium">{node.id}</div>
          {node.data?.label && (
            <div className="text-xs text-gray-500">{String(node.data.label)}</div>
          )}
        </div>
      ))}

      {/* Edges visualization */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {edges.map((edge) => {
          const sourceNode = nodes.find((n) => n.id === edge.source);
          const targetNode = nodes.find((n) => n.id === edge.target);
          
          if (!sourceNode || !targetNode) return null;

          return (
            <line
              key={edge.id}
              x1={sourceNode.position.x + 60}
              y1={sourceNode.position.y + 30}
              x2={targetNode.position.x + 60}
              y2={targetNode.position.y + 30}
              stroke={edge.animated ? '#1677ff' : '#9ca3af'}
              strokeWidth={2}
              strokeDasharray={edge.animated ? '5,5' : 'none'}
            />
          );
        })}
      </svg>

      {/* Children for custom content */}
      {children}
    </div>
  );
}

export default Canvas;
