import React from 'react';
import { cn } from '../index';

// Queue Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Message and todo queue with attachments

export interface QueueItem {
  id: string;
  type: 'message' | 'task' | 'attachment';
  title: string;
  status: 'pending' | 'processing' | 'complete' | 'error';
  timestamp: Date;
  attachments?: Array<{
    id: string;
    name: string;
    size: string;
  }>;
}

export interface QueueProps {
  items: QueueItem[];
  title?: string;
  variant?: 'default' | 'compact' | 'sidebar';
  maxItems?: number;
  showTimestamps?: boolean;
  onItemClick?: (itemId: string) => void;
  onRemove?: (itemId: string) => void;
  className?: string;
}

export function Queue({
  items,
  title = 'Queue',
  variant = 'default',
  maxItems,
  showTimestamps = true,
  onItemClick,
  onRemove,
  className,
}: QueueProps) {
  const displayItems = maxItems ? items.slice(0, maxItems) : items;

  const statusConfig = {
    pending: { color: 'text-gray-400', bg: 'bg-gray-100', icon: '○' },
    processing: { color: 'text-blue-500', bg: 'bg-blue-100', icon: '◐' },
    complete: { color: 'text-green-500', bg: 'bg-green-100', icon: '✓' },
    error: { color: 'text-red-500', bg: 'bg-red-100', icon: '✕' },
  };

  const typeIcons = {
    message: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    task: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    attachment: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
      </svg>
    ),
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    }).format(date);
  };

  if (variant === 'sidebar') {
    return (
      <div className={cn('w-72 h-full border-l border-gray-200 bg-white flex flex-col', className)}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h3 className="text-sm font-medium text-gray-900">{title}</h3>
          <span className="text-xs text-gray-400">{items.length} items</span>
        </div>

        {/* Queue items */}
        <div className="flex-1 overflow-y-auto">
          {displayItems.map((item) => {
            const status = statusConfig[item.status];

            return (
              <div
                key={item.id}
                className="flex items-start gap-3 p-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100"
                onClick={() => onItemClick?.(item.id)}
              >
                <div className={cn('p-1.5 rounded', status.bg, status.color)}>
                  {typeIcons[item.type]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-900 truncate">{item.title}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={cn('text-xs', status.color)}>{status.icon}</span>
                    {showTimestamps && (
                      <span className="text-xs text-gray-400">{formatTime(item.timestamp)}</span>
                    )}
                  </div>
                </div>

                {onRemove && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(item.id);
                    }}
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-900">{title}</h3>
        <span className="text-xs text-gray-400">{items.length} items</span>
      </div>

      {/* Items */}
      <div className="space-y-1">
        {displayItems.map((item) => {
          const status = statusConfig[item.status];

          return (
            <div
              key={item.id}
              className={cn(
                'flex items-center gap-2 p-2 rounded-lg border transition-colors',
                'hover:bg-gray-50',
                variant === 'compact' && 'p-1.5'
              )}
              onClick={() => onItemClick?.(item.id)}
            >
              <div className={cn('p-1 rounded', status.bg)}>
                <span className={cn('text-xs', status.color)}>{status.icon}</span>
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-sm truncate">{item.title}</span>
              </div>

              {showTimestamps && (
                <span className="text-xs text-gray-400">
                  {formatTime(item.timestamp)}
                </span>
              )}

              {onRemove && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item.id);
                  }}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Queue;
