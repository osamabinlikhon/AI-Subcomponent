import React from 'react';
import { cn, useDesignTokens } from '../index';

// Loader Component - Implements RICH paradigm's Confirmation
// C (Confirmation): Loading states for AI operations
// Accessibility: Uses role="status" and aria-label for screen readers

export interface LoaderProps {
  variant?: 'spinner' | 'dots' | 'bars' | 'pulse';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white' | 'gray';
  text?: string;
  className?: string;
}

export function Loader({
  variant = 'spinner',
  size = 'md',
  color = 'primary',
  text,
  className,
}: LoaderProps) {
  // Use design tokens for consistent theming
  const tokens = useDesignTokens();

  const sizeClasses = {
    sm: { container: 'gap-1', element: 'w-3 h-3' },
    md: { container: 'gap-1.5', element: 'w-4 h-4' },
    lg: { container: 'gap-2', element: 'w-5 h-5' },
  };

  // Use design tokens for color mapping
  const colorClasses = {
    primary: tokens.colorPrimary,
    white: '#FFFFFF',
    gray: tokens.colorTextPlaceholder,
  };

  const sizeConfig = sizeClasses[size];

  // Generate accessible loading text
  const accessibilityLabel = text
    ? `Loading: ${text}`
    : 'Loading content';

  const loaders = {
    spinner: (
      <div
        role="status"
        aria-label="Loading spinner"
        aria-hidden="false"
        className={cn(
          'border-2 border-t-transparent rounded-full animate-spin',
          sizeConfig.element
        )}
        style={{
          borderColor: color === 'primary' ? 'transparent' : tokens.colorBorderSecondary,
          borderTopColor: colorClasses[color],
        }}
      />
    ),
    dots: (
      <div
        role="status"
        aria-label="Loading dots animation"
        aria-hidden="false"
        className={cn('flex items-center', sizeConfig.container)}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(sizeConfig.element, 'rounded-full animate-bounce')}
            style={{
              backgroundColor: colorClasses[color],
              animationDelay: `${i * 150}ms`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    ),
    bars: (
      <div
        role="status"
        aria-label="Loading bars animation"
        aria-hidden="false"
        className={cn('flex items-end h-6 gap-0.5', sizeConfig.container)}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              'w-1 rounded-t animate-pulse',
              size === 'sm' ? 'h-3' : size === 'md' ? 'h-4' : 'h-5'
            )}
            style={{
              backgroundColor: colorClasses[color],
              animationDelay: `${i * 100}ms`,
              animationDuration: '1s',
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    ),
    pulse: (
      <div
        role="status"
        aria-label="Loading pulse animation"
        aria-hidden="false"
        className={cn('flex items-center', sizeConfig.container)}
      >
        <div
          className={cn(sizeConfig.element, 'rounded-full animate-ping')}
          style={{
            backgroundColor: colorClasses[color],
          }}
          aria-hidden="true"
        />
      </div>
    ),
  };

  return (
    <div
      className={cn('flex items-center gap-2', className)}
      role="status"
      aria-live="polite"
      aria-label={accessibilityLabel}
    >
      {loaders[variant]}
      {text && (
        <span
          className={cn('text-sm')}
          style={{
            color: color === 'white' ? '#FFFFFF' : tokens.colorTextDescription,
          }}
        >
          {text}
        </span>
      )}
      {/* Screen reader only text for additional context */}
      <span className="sr-only" aria-live="off">
        {text ? `Content is loading: ${text}` : 'Content is loading'}
      </span>
    </div>
  );
}

export default Loader;
