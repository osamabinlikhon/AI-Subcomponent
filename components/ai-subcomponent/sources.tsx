import React from 'react';
import { cn } from '../index';

// Sources Component - Implements RICH paradigm's Conversation clarity
// C (Conversation): Source attribution for AI responses

export interface Source {
  id: string;
  title: string;
  url?: string;
  snippet?: string;
  favicon?: string;
}

export interface SourcesProps {
  sources: Source[];
  variant?: 'default' | 'compact' | 'numbered';
  showSnippets?: boolean;
  maxItems?: number;
  className?: string;
}

export function Sources({
  sources,
  variant = 'default',
  showSnippets = false,
  maxItems,
  className,
}: SourcesProps) {
  const displaySources = maxItems ? sources.slice(0, maxItems) : sources;
  const remainingCount = maxItems && sources.length > maxItems ? sources.length - maxItems : 0;

  if (!displaySources.length) return null;

  const variantClasses = {
    default: 'space-y-2',
    compact: 'flex flex-wrap gap-2',
    numbered: 'space-y-1',
  };

  const getFaviconUrl = (url?: string) => {
    if (!url) return undefined;
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=16`;
    } catch {
      return undefined;
    }
  };

  return (
    <div className={cn('my-2', className)}>
      <h4 className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
        Sources
      </h4>
      
      <div className={variantClasses[variant]}>
        {displaySources.map((source, index) => (
          <a
            key={source.id}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors',
              variant === 'compact' && 'p-1.5',
              variant === 'numbered' && 'items-center'
            )}
          >
            {/* Number indicator */}
            {variant === 'numbered' && (
              <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs text-gray-600">
                {index + 1}
              </span>
            )}

            {/* Favicon */}
            {source.favicon && (
              <img
                src={source.favicon}
                alt=""
                className="w-4 h-4 rounded mt-0.5"
              />
            )}
            {!source.favicon && source.url && (
              <img
                src={getFaviconUrl(source.url)}
                alt=""
                className="w-4 h-4 rounded mt-0.5"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}

            {/* Content */}
            <div className={cn('flex-1 min-w-0', variant === 'compact' && 'max-w-[200px]')}>
              <div className={cn(
                'text-sm text-gray-900 truncate',
                variant === 'compact' && 'text-xs'
              )}>
                {source.title}
              </div>
              {showSnippets && source.snippet && (
                <div className="text-xs text-gray-500 line-clamp-2 mt-0.5">
                  {source.snippet}
                </div>
              )}
            </div>

            {/* External link icon */}
            <svg
              className={cn('w-4 h-4 text-gray-400 flex-shrink-0', variant === 'compact' && 'w-3 h-3')}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        ))}

        {/* Show more indicator */}
        {remainingCount > 0 && (
          <div className="text-sm text-gray-500">
            +{remainingCount} more source{remainingCount > 1 ? 's' : ''}
          </div>
        )}
      </div>
    </div>
  );
}

export default Sources;
