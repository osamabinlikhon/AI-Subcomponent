import React from 'react';
import { cn } from '../index';

// Panel Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Panel component for canvas overlays

export interface PanelProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  title?: string;
  children: React.ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  className?: string;
}

export function Panel({
  position = 'top-left',
  title,
  children,
  collapsible = false,
  defaultExpanded = true,
  className,
}: PanelProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  return (
    <div
      className={cn(
        'absolute z-10',
        positionClasses[position],
        className
      )}
    >
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        {/* Header */}
        {(title || collapsible) && (
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
            {title && <h3 className="text-sm font-medium text-gray-900">{title}</h3>}
            
            {collapsible && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className={cn('w-4 h-4 transition-transform', !isExpanded && 'rotate-180')}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Content */}
        {(!collapsible || isExpanded) && (
          <div className="p-4">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export default Panel;
