import React from 'react';
import { cn } from '../index';

// Web Preview Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Embedded web page previews

export interface WebPreviewProps {
  url: string;
  title?: string;
  description?: string;
  image?: string;
  favicon?: string;
  loading?: boolean;
  error?: string;
  showControls?: boolean;
  className?: string;
}

export function WebPreview({
  url,
  title,
  description,
  image,
  favicon,
  loading = false,
  error,
  showControls = true,
  className,
}: WebPreviewProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(loading);

  const getFaviconUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
    } catch {
      return undefined;
    }
  };

  const displayFavicon = favicon || getFaviconUrl(url);

  if (error) {
    return (
      <div className={cn('p-4 border border-red-200 rounded-lg bg-red-50', className)}>
        <div className="flex items-center gap-2 text-red-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-medium">Failed to load preview</span>
        </div>
        <p className="mt-1 text-sm text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className={cn('border border-gray-200 rounded-lg overflow-hidden', className)}>
      {/* Preview header */}
      <div
        className="flex items-center gap-3 p-3 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Favicon */}
        {displayFavicon && (
          <img
            src={displayFavicon}
            alt=""
            className="w-5 h-5 rounded"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        )}

        {/* URL/Title */}
        <div className="flex-1 min-w-0">
          {title ? (
            <div className="text-sm font-medium text-gray-900 truncate">{title}</div>
          ) : (
            <div className="text-sm text-gray-600 truncate">{url}</div>
          )}
          {description && (
            <div className="text-xs text-gray-400 truncate">{description}</div>
          )}
        </div>

        {/* Expand/Collapse indicator */}
        {showControls && (
          <svg
            className={cn('w-4 h-4 text-gray-400 transition-transform', isExpanded && 'rotate-180')}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </div>

      {/* Preview image */}
      {image && (
        <div className="border-t border-gray-100">
          <div className="relative aspect-video bg-gray-100">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-[#1677ff] border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <img
              src={image}
              alt=""
              className={cn('w-full h-full object-cover', isLoading && 'opacity-0')}
              onLoad={() => setIsLoading(false)}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                setIsLoading(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Expanded iframe view */}
      {isExpanded && (
        <div className="border-t border-gray-100">
          <iframe
            src={url}
            title={title || url}
            className="w-full h-96 border-0"
            sandbox="allow-scripts allow-same-origin"
          />
        </div>
      )}
    </div>
  );
}

export default WebPreview;
