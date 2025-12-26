import React from 'react';
import { cn } from '../index';

// Toolbar Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Node toolbar for workflow elements

export interface ToolbarProps {
  items: Array<{
    id: string;
    label: string;
    icon?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }>;
  onAddNode?: (type: string) => void;
  className?: string;
}

export function Toolbar({
  items,
  onAddNode,
  className,
}: ToolbarProps) {
  return (
    <div className={cn(
      'flex flex-col gap-1 p-2 bg-white border border-gray-200 rounded-lg shadow-sm',
      className
    )}>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            onAddNode?.(item.id);
            item.onClick?.();
          }}
          disabled={item.disabled}
          className={cn(
            'flex items-center gap-2 px-3 py-2 text-sm text-gray-700',
            'hover:bg-gray-100 rounded transition-colors',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          title={item.label}
        >
          {item.icon && (
            <span className="w-4 h-4">{item.icon}</span>
          )}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// Common toolbar items
export const NODE_TYPES = {
  input: {
    id: 'input',
    label: 'Input Node',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>,
  },
  process: {
    id: 'process',
    label: 'Process Node',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>,
  },
  decision: {
    id: 'decision',
    label: 'Decision Node',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    </svg>,
  },
  output: {
    id: 'output',
    label: 'Output Node',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>,
  },
};

export default Toolbar;
