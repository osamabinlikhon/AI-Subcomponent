import React from 'react';
import { cn } from '../index';

// Node Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Node component for workflow graphs

export interface NodeProps {
  id: string;
  label: string;
  type?: 'default' | 'input' | 'output' | 'process' | 'decision';
  status?: 'idle' | 'processing' | 'complete' | 'error';
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function Node({
  id,
  label,
  type = 'default',
  status = 'idle',
  selected = false,
  onClick,
  className,
  children,
}: NodeProps) {
  const typeConfig = {
    default: { shape: 'rounded-lg', border: 'border-gray-200' },
    input: { shape: 'rounded-t-xl border-b-4', border: 'border-blue-400' },
    output: { shape: 'rounded-b-xl border-t-4', border: 'border-green-400' },
    process: { shape: 'rounded-lg border-2', border: 'border-[#1677ff]' },
    decision: { shape: 'diamond rotate-45', border: 'border-orange-400' },
  };

  const statusConfig = {
    idle: { bg: 'bg-white', icon: null },
    processing: { bg: 'bg-blue-50', icon: '◐' },
    complete: { bg: 'bg-green-50', icon: '✓' },
    error: { bg: 'bg-red-50', icon: '✕' },
  };

  const config = typeConfig[type];
  const statusStyle = statusConfig[status];

  return (
    <div
      className={cn(
        'relative flex items-center gap-2 p-3 bg-white shadow-sm',
        config.shape,
        config.border,
        selected && 'ring-2 ring-[#1677ff]',
        statusStyle.bg,
        className
      )}
      onClick={onClick}
      style={{ minWidth: '120px' }}
    >
      {/* Status indicator */}
      {status !== 'idle' && (
        <div className={cn(
          'w-2 h-2 rounded-full',
          status === 'processing' ? 'bg-blue-500 animate-pulse' :
          status === 'complete' ? 'bg-green-500' :
          status === 'error' ? 'bg-red-500' : 'bg-gray-400'
        )} />
      )}

      {/* Label */}
      <div className="text-sm font-medium">{label}</div>

      {/* Children for custom content */}
      {children}

      {/* Handle indicators for connections */}
      <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-4 bg-gray-300 rounded-r" />
      <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-4 bg-gray-300 rounded-l" />
    </div>
  );
}

export default Node;
