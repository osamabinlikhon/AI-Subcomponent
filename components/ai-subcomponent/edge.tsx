import React from 'react';
import { cn } from '../index';

// Edge Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Connection line component for workflow edges

export interface EdgeProps {
  id: string;
  source: { x: number; y: number };
  target: { x: number; y: number };
  animated?: boolean;
  label?: string;
  selected?: boolean;
  type?: 'default' | 'step' | 'smoothstep' | 'bezier';
  onClick?: () => void;
  className?: string;
}

export function Edge({
  id,
  source,
  target,
  animated = false,
  label,
  selected = false,
  type = 'default',
  onClick,
  className,
}: EdgeProps) {
  const getPath = () => {
    const dx = target.x - source.x;
    const dy = target.y - source.y;

    switch (type) {
      case 'step':
        return `M ${source.x} ${source.y} L ${source.x} ${(source.y + target.y) / 2} L ${target.x} ${(source.y + target.y) / 2} L ${target.x} ${target.y}`;
      case 'smoothstep':
        return `M ${source.x} ${source.y} C ${source.x} ${source.y + dy * 0.5}, ${target.x} ${target.y - dy * 0.5}, ${target.x} ${target.y}`;
      case 'bezier':
        return `M ${source.x} ${source.y} C ${source.x + dx * 0.5} ${source.y}, ${target.x - dx * 0.5} ${target.y}, ${target.x} ${target.y}`;
      default:
        return `M ${source.x} ${source.y} L ${target.x} ${target.y}`;
    }
  };

  return (
    <g className={cn('pointer-events-none', className)} onClick={onClick}>
      {/* Main edge line */}
      <path
        d={getPath()}
        fill="none"
        stroke={selected ? '#1677ff' : '#9ca3af'}
        strokeWidth={selected ? 3 : 2}
        strokeDasharray={animated ? '8,4' : 'none'}
        className={cn(
          'transition-all duration-200',
          animated && 'animate-pulse'
        )}
      />

      {/* Arrow head */}
      <polygon
        points={`${target.x},${target.y - 6} ${target.x + 8},${target.y} ${target.x},${target.y + 6}`}
        fill={selected ? '#1677ff' : '#9ca3af'}
        transform={`rotate(${Math.atan2(target.y - source.y, target.x - source.x) * (180 / Math.PI)}, ${target.x}, ${target.y})`}
      />

      {/* Label */}
      {label && (
        <foreignObject
          x={(source.x + target.x) / 2 - 50}
          y={(source.y + target.y) / 2 - 10}
          width={100}
          height={20}
        >
          <div className="text-xs text-center bg-white px-2 rounded text-gray-600">
            {label}
          </div>
        </foreignObject>
      )}
    </g>
  );
}

export default Edge;
