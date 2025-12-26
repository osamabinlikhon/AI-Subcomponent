import React from 'react';
import { cn } from '../index';

// Inline Citation Component - Implements RICH paradigm's Conversation clarity
// C (Conversation): Collapsible source citations within AI responses

export interface InlineCitationProps {
  sources: Array<{
    id: string;
    title: string;
    url?: string;
    snippet?: string;
  }>;
  variant?: 'default' | 'bracket' | 'superscript';
  showOnHover?: boolean;
  className?: string;
}

export function InlineCitation({
  sources,
  variant = 'default',
  showOnHover = false,
  className,
}: InlineCitationProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const sourceLabels = sources.map((_, i) => {
    if (i < 26) return String.fromCharCode(65 + i);
    return `${String.fromCharCode(65 + Math.floor(i / 26) - 1)}${String.fromCharCode(65 + (i % 26))}`;
  });

  if (variant === 'bracket') {
    return (
      <sup className={cn('inline-flex items-start gap-0.5', className)}>
        <span>[</span>
        {sources.map((source, index) => (
          <React.Fragment key={source.id}>
            {index > 0 && <span>, </span>}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-blue-500 hover:underline"
            >
              {sourceLabels[index]}
            </button>
          </React.Fragment>
        ))}
        <span>]</span>

        {/* Popover */}
        {isOpen && (
          <div className="absolute z-10 mt-2 p-3 bg-white border border-gray-200 rounded-lg shadow-lg max-w-md">
            {sources.map((source, index) => (
              <div key={source.id} className="mb-2 last:mb-0">
                <div className="text-xs font-medium text-gray-500">
                  [{sourceLabels[index]}]
                </div>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:underline"
                >
                  {source.title}
                </a>
                {source.snippet && (
                  <p className="text-xs text-gray-500 mt-1">{source.snippet}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </sup>
    );
  }

  if (variant === 'superscript') {
    return (
      <sup className={cn('inline-flex items-start gap-0.5', className)}>
        {sources.map((source, index) => (
          <React.Fragment key={source.id}>
            {index > 0 && <span>, </span>}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'text-blue-500 hover:underline',
                showOnHover && 'opacity-0 group-hover:opacity-100 transition-opacity'
              )}
            >
              {sourceLabels[index]}
            </button>
          </React.Fragment>
        ))}
      </sup>
    );
  }

  // Default variant - icon-based citation
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'inline-flex items-center gap-1 px-1.5 py-0.5 text-xs bg-blue-50 text-blue-600 rounded',
          'hover:bg-blue-100 transition-colors',
          showOnHover && 'opacity-0 group-hover:opacity-100 transition-opacity'
        )}
      >
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
        </svg>
        <span>{sourceLabels.join(', ')}</span>
      </button>
    </span>
  );
}

export default InlineCitation;
