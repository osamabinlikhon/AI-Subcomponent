import React from 'react';
import { cn } from '../index';

// Tool Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Balances chat interface with tool/action execution

export interface ToolCall {
  id: string;
  name: string;
  input?: Record<string, unknown>;
  output?: unknown;
  status: 'pending' | 'streaming' | 'complete' | 'error';
  error?: string;
  startTime?: Date;
  endTime?: Date;
}

export interface ToolProps {
  tool: ToolCall;
  showInput?: boolean;
  showOutput?: boolean;
  showDuration?: boolean;
  variant?: 'default' | 'compact' | 'expanded';
  className?: string;
}

export function Tool({
  tool,
  showInput = true,
  showOutput = true,
  showDuration = true,
  variant = 'default',
  className,
}: ToolProps) {
  const formatDuration = (start?: Date, end?: Date) => {
    if (!start || !end) return null;
    const duration = end.getTime() - start.getTime();
    if (duration < 1000) return `${duration}ms`;
    if (duration < 60000) return `${(duration / 1000).toFixed(1)}s`;
    return `${Math.floor(duration / 60000)}m ${Math.floor((duration % 60000) / 1000)}s`;
  };

  const statusConfig = {
    pending: { color: 'text-gray-400', bg: 'bg-gray-100', label: 'Pending' },
    streaming: { color: 'text-blue-500', bg: 'bg-blue-100', label: 'Running' },
    complete: { color: 'text-green-500', bg: 'bg-green-100', label: 'Complete' },
    error: { color: 'text-red-500', bg: 'bg-red-100', label: 'Error' },
  };

  const status = statusConfig[tool.status];

  if (variant === 'compact') {
    return (
      <div className={cn('flex items-center gap-2 text-sm', className)}>
        <div className={cn('px-2 py-0.5 rounded text-xs font-medium', status.bg, status.color)}>
          {status.label}
        </div>
        <span className="font-mono text-xs">{tool.name}</span>
        {tool.status === 'streaming' && (
          <span className="flex gap-1">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={cn('border border-gray-200 rounded-lg overflow-hidden', className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className={cn('px-2 py-0.5 rounded text-xs font-medium', status.bg, status.color)}>
            {status.label}
          </div>
          <span className="font-mono text-sm font-medium">{tool.name}</span>
        </div>
        
        {showDuration && tool.startTime && tool.endTime && (
          <span className="text-xs text-gray-400">
            {formatDuration(tool.startTime, tool.endTime)}
          </span>
        )}
      </div>

      {/* Input - RICH: Intention transparency */}
      {showInput && tool.input && (
        <div className="px-3 py-2 border-b border-gray-100">
          <div className="text-xs text-gray-500 mb-1">Input</div>
          <pre className="text-xs font-mono bg-gray-900 text-green-400 p-2 rounded overflow-x-auto">
            {JSON.stringify(tool.input, null, 2)}
          </pre>
        </div>
      )}

      {/* Output */}
      {showOutput && tool.output && (
        <div className="px-3 py-2">
          <div className="text-xs text-gray-500 mb-1">Output</div>
          <pre className="text-xs font-mono bg-gray-50 text-gray-700 p-2 rounded overflow-x-auto">
            {JSON.stringify(tool.output, null, 2)}
          </pre>
        </div>
      )}

      {/* Error */}
      {tool.status === 'error' && tool.error && (
        <div className="px-3 py-2 bg-red-50 border-t border-red-100">
          <div className="text-xs text-red-600 font-medium mb-1">Error</div>
          <div className="text-sm text-red-700">{tool.error}</div>
        </div>
      )}
    </div>
  );
}

export default Tool;
