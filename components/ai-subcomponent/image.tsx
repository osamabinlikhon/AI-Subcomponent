import React from 'react';
import { cn } from '../index';

// Image Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): AI-generated image display with actions

export interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape';
  prompt?: string;
  status?: 'loading' | 'complete' | 'error';
  actions?: React.ReactNode;
  onRetry?: () => void;
  className?: string;
}

export function Image({
  src,
  alt,
  width,
  height,
  aspectRatio = 'square',
  prompt,
  status = 'complete',
  actions,
  onRetry,
  className,
}: ImageProps) {
  const [isLoaded, setIsLoaded] = React.useState(status === 'complete');
  const [hasError, setHasError] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);

  const aspectRatioClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
  };

  const handleLoad = () => {
    setIsLoaded(true);
    setHasError(false);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(false);
  };

  return (
    <div className={cn('relative group', className)}>
      {/* Image container */}
      <div
        className={cn(
          'relative overflow-hidden rounded-lg bg-gray-100',
          aspectRatioClasses[aspectRatio],
          isExpanded && 'fixed inset-4 z-50 bg-black/90 flex items-center justify-center'
        )}
        style={width ? { width } : {}}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Loading state */}
        {status === 'loading' && !isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-[#1677ff] border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-gray-500">Generating...</span>
            </div>
          </div>
        )}

        {/* Error state */}
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="flex flex-col items-center gap-2">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm text-gray-500">Failed to load image</span>
              {onRetry && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setHasError(false);
                    onRetry();
                  }}
                  className="text-sm text-[#1677ff] hover:underline"
                >
                  Retry
                </button>
              )}
            </div>
          </div>
        )}

        {/* Actual image */}
        {(isLoaded || !hasError) && (
          <img
            src={src}
            alt={alt}
            onLoad={handleLoad}
            onError={handleError}
            className={cn(
              'w-full h-full object-cover transition-opacity duration-300',
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
            style={height ? { height } : {}}
          />
        )}

        {/* Expanded view close button */}
        {isExpanded && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(false);
            }}
            className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Prompt display */}
      {prompt && (
        <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-600">
          <span className="font-medium text-gray-500">Prompt: </span>
          {prompt}
        </div>
      )}

      {/* Actions */}
      {actions && (
        <div className="mt-2 flex items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}

export default Image;
