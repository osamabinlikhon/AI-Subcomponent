import React from 'react';
import { cn } from '../index';

// Connection Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Connection line component for workflow edges

export interface ConnectionProps {
  source: { x: number; y: number };
  target: { x: number; y: number };
  animated?: boolean;
  status?: 'idle' | 'active' | 'complete' | 'error';
  label?: string;
  className?: string;
}

export function Connection({
  source,
  target,
  animated = false,
  status = 'idle',
  label,
  className,
}: ConnectionProps) {
  const statusColors = {
    idle: '#9ca3af',
    active: '#1677ff',
    complete: '#52c41a',
    error: '#ff4d4f',
  };

  const midX = (source.x + target.x) / 2;
  const midY = (source.y + target.y) / 2;

  return (
    <g className={className}>
      {/* Connection line */}
      <line
        x1={source.x}
        y1={source.y}
        x2={target.x}
        y2={target.y}
        stroke={statusColors[status]}
        strokeWidth={2}
        strokeDasharray={animated ? '8,4' : 'none'}
        className={cn(
          'transition-all duration-300',
          animated && 'animate-pulse'
        )}
      />

      {/* Source handle */}
      <circle
        cx={source.x}
        cy={source.y}
        r={4}
        fill={statusColors[status]}
        className="transition-all duration-300"
      />

      {/* Target handle */}
      <circle
        cx={target.x}
        cy={target.y}
        r={4}
        fill={statusColors[status]}
        className="transition-all duration-300"
      />

      {/* Arrow head */}
      <polygon
        points={`${target.x},${target.y - 8} ${target.x + 10},${target.y} ${target.x},${target.y + 8}`}
        fill={statusColors[status]}
        transform={`rotate(${Math.atan2(target.y - source.y, target.x - source.x) * (180 / Math.PI)}, ${target.x}, ${target.y})`}
      />

      {/* Label */}
      {label && (
        <foreignObject x={midX - 50} y={midY - 10} width={100} height={20}>
          <div className="text-xs text-center bg-white px-2 py-0.5 rounded text-gray-600">
            {label}
          </div>
        </foreignObject>
      )}
    </g>
  );
}

export default Connection;
