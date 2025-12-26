import React from 'react';
import { cn } from '../index';

// Checkpoint Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Progress checkpoint visualization

export interface CheckpointProps {
  label: string;
  description?: string;
  status: 'pending' | 'active' | 'completed' | 'error';
  progress?: number;
  timestamp?: Date;
  variant?: 'default' | 'compact' | 'timeline';
  onClick?: () => void;
  className?: string;
}

export function Checkpoint({
  label,
  description,
  status,
  progress,
  timestamp,
  variant = 'default',
  onClick,
  className,
}: CheckpointProps) {
  const statusConfig = {
    pending: {
      color: 'text-gray-400',
      bg: 'bg-gray-100',
      border: 'border-gray-200',
      icon: '○',
    },
    active: {
      color: 'text-blue-500',
      bg: 'bg-blue-100',
      border: 'border-blue-500',
      icon: '◐',
    },
    completed: {
      color: 'text-green-500',
      bg: 'bg-green-100',
      border: 'border-green-500',
      icon: '✓',
    },
    error: {
      color: 'text-red-500',
      bg: 'bg-red-100',
      border: 'border-red-500',
      icon: '✕',
    },
  };

  const config = statusConfig[status];

  const formatTime = (date?: Date) => {
    if (!date) return null;
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    }).format(date);
  };

  if (variant === 'compact') {
    return (
      <div
        className={cn(
          'flex items-center gap-2 text-sm',
          onClick && 'cursor-pointer',
          className
        )}
        onClick={onClick}
      >
        <div
          className={cn(
            'w-6 h-6 rounded-full flex items-center justify-center text-xs',
            config.bg,
            config.color
          )}
        >
          {status === 'active' ? (
            <span className="animate-spin">⟳</span>
          ) : (
            config.icon
          )}
        </div>
        <span className={status === 'completed' ? 'text-gray-400 line-through' : ''}>
          {label}
        </span>
      </div>
    );
  }

  if (variant === 'timeline') {
    return (
      <div className={cn('flex items-start gap-4', className)}>
        {/* Timeline connector */}
        <div className="flex flex-col items-center">
          <div
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm',
              config.bg,
              config.color,
              status === 'active' && 'animate-pulse'
            )}
          >
            {status === 'active' ? (
              <span className="animate-spin">⟳</span>
            ) : (
              config.icon
            )}
          </div>
          <div className="w-0.5 h-full bg-gray-200 mt-2" />
        </div>

        {/* Content */}
        <div className="flex-1 pb-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-sm">{label}</span>
            {timestamp && (
              <span className="text-xs text-gray-400">{formatTime(timestamp)}</span>
            )}
          </div>
          {description && (
            <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          )}
          {status === 'active' && progress !== undefined && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1677ff] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 rounded-lg border transition-colors',
        config.border,
        onClick && 'cursor-pointer hover:bg-gray-50',
        className
      )}
      onClick={onClick}
    >
      {/* Status icon */}
      <div
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center text-lg',
          config.bg,
          config.color,
          status === 'active' && 'animate-pulse'
        )}
      >
        {status === 'active' ? (
          <span className="animate-spin">⟳</span>
        ) : (
          config.icon
        )}
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="font-medium text-sm">{label}</div>
        {description && (
          <div className="text-xs text-gray-500 mt-0.5">{description}</div>
        )}
      </div>

      {/* Progress or timestamp */}
      {status === 'active' && progress !== undefined && (
        <div className="text-right">
          <div className="text-lg font-semibold text-[#1677ff]">{progress}%</div>
        </div>
      )}
      {timestamp && (
        <div className="text-xs text-gray-400">{formatTime(timestamp)}</div>
      )}
    </div>
  );
}

export default Checkpoint;
