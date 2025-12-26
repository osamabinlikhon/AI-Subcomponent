import React from 'react';
import { cn } from '../index';

// Artifact Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Rich document/code display component

export interface ArtifactProps {
  type: 'code' | 'document' | 'chart' | 'table';
  content: React.ReactNode;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  className?: string;
}

export function Artifact({
  type,
  content,
  title,
  description,
  actions,
  collapsible = false,
  defaultExpanded = true,
  className,
}: ArtifactProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  const typeIcons = {
    code: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    document: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    chart: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    table: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  };

  const typeColors = {
    code: 'text-blue-500 bg-blue-50',
    document: 'text-green-500 bg-green-50',
    chart: 'text-purple-500 bg-purple-50',
    table: 'text-orange-500 bg-orange-50',
  };

  return (
    <div className={cn('border border-gray-200 rounded-lg overflow-hidden', className)}>
      {/* Header */}
      {(title || actions) && (
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-3">
            {type && (
              <div className={cn('p-1.5 rounded-lg', typeColors[type])}>
                {typeIcons[type]}
              </div>
            )}
            <div>
              {title && <h4 className="text-sm font-medium text-gray-900">{title}</h4>}
              {description && <p className="text-xs text-gray-500">{description}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {actions}
            
            {/* Collapse/Expand button */}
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
        </div>
      )}

      {/* Content */}
      {(!collapsible || isExpanded) && (
        <div className="p-4">
          {content}
        </div>
      )}
    </div>
  );
}

export default Artifact;
