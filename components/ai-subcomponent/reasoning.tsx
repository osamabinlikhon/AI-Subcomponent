import React from 'react';
import { cn, DESIGN_TOKENS } from '../index';

// Reasoning Component - Implements RICH paradigm's Conversation clarity
// C (Conversation): Ensures AI communicates its reasoning process clearly
// A11y: Provides aria-live regions for streaming reasoning content
// Performance: Optimized for streaming updates without full re-renders

export interface ReasoningProps {
  content: string;
  isStreaming?: boolean;
  status?: 'reasoning' | 'converting' | 'complete';
  variant?: 'default' | 'minimal' | 'expanded';
  showLabel?: boolean;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  
  // A11y: Accessibility props
  ariaLabel?: string;
  ariaDescribedBy?: string;
  
  className?: string;
}

export function Reasoning({
  content,
  isStreaming = false,
  status = 'complete',
  variant = 'default',
  showLabel = true,
  collapsible = true,
  defaultExpanded = true,
  ariaLabel = 'AI reasoning process',
  ariaDescribedBy,
  className,
}: ReasoningProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const prevContentRef = React.useRef(content);

  // Performance: Only update content on re-render if changed
  React.useEffect(() => {
    prevContentRef.current = content;
  }, [content]);

  const statusConfig = {
    reasoning: { 
      color: 'text-[var(--colorWarning,#faad14)]', 
      label: 'Thinking...', 
      bg: 'bg-[var(--colorWarningBg,#fff7e6)]',
      border: 'border-[var(--colorWarning,#faad14)]',
      icon: (
        <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      ),
    },
    converting: { 
      color: 'text-[var(--colorPrimary,#1677ff)]', 
      label: 'Formatting response...', 
      bg: 'bg-[var(--colorPrimaryBg,#e6f7ff)]',
      border: 'border-[var(--colorPrimary,#1677ff)]',
      icon: (
        <svg className="w-4 h-4 animate-spin" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
    complete: { 
      color: 'text-[var(--colorTextSecondary,#8c8c8c)]', 
      label: 'Reasoning', 
      bg: 'bg-transparent',
      border: 'border-[var(--colorBorder,#d9d9d9)]',
      icon: (
        <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      ),
    },
  };

  const currentStatus = statusConfig[status];

  const variantStyles = {
    default: `bg-[var(--colorWarningBg,#fff7e6)] border-l-4 border-[var(--colorWarning,#faad14)] rounded-r-lg`,
    minimal: 'bg-transparent',
    expanded: `bg-gradient-to-r from-[var(--colorWarningBg,#fff7e6)] to-white border-l-4 border-[var(--colorWarning,#faad14)] rounded-r-lg`,
  };

  if (!content && !isStreaming) return null;

  // A11y: Icon + text status (never color-only)
  const getStatusIndicator = () => {
    if (isStreaming || status === 'reasoning') {
      return (
        <span 
          className="flex items-center gap-1.5" 
          aria-label="AI is thinking"
          role="status"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--colorWarning,#faad14)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--colorWarning,#faad14)]"></span>
          </span>
          <span className={currentStatus.color}>{currentStatus.label}</span>
        </span>
      );
    }
    
    return (
      <span 
        className={cn('flex items-center gap-1.5', currentStatus.color)}
        role="status"
        aria-label="Reasoning complete"
      >
        {currentStatus.icon}
        <span>{currentStatus.label}</span>
      </span>
    );
  };

  return (
    <details
      className={cn('my-2 group', className)}
      open={defaultExpanded}
    >
      {/* Header with status - RICH: Conversation clarity */}
      <summary
        className={cn(
          'flex items-center gap-2 px-3 py-2 cursor-pointer select-none',
          'hover:bg-[var(--colorFillAlter,#fafafa)] transition-colors duration-200',
          'rounded-lg',
          variant !== 'minimal' && variantStyles.default,
          variant === 'expanded' && variantStyles.expanded,
          // A11y: Focus styles
          'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)] focus:ring-offset-2'
        )}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        role="button"
        aria-expanded={isExpanded}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }
        }}
      >
        {/* Status indicator with icon AND label - A11y */}
        {getStatusIndicator()}

        {/* Collapsible toggle */}
        {collapsible && content && (
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsExpanded(!isExpanded);
            }}
            className={cn(
              'ml-auto p-1 text-[var(--colorTextTertiary,#8c8c8c)]',
              'hover:text-[var(--colorText,#262626)] transition-colors',
              'focus:outline-none focus:ring-1 focus:ring-[var(--colorPrimary,#1677ff)]',
              'rounded transition-transform duration-200'
            )}
            aria-label={isExpanded ? 'Collapse reasoning' : 'Expand reasoning'}
          >
            <svg
              className={cn('w-4 h-4 transition-transform duration-200', isExpanded && 'rotate-180')}
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}
      </summary>

      {/* Content - RICH: Clear communication with aria-live */}
      {(isExpanded || !collapsible) && (content || isStreaming) && (
        <div
          ref={contentRef}
          className={cn(
            'px-3 py-2 text-sm text-[var(--colorText,#262626)]',
            variant !== 'minimal' && 'ml-4 mt-1'
          )}
          role="log"
          aria-live={isStreaming ? 'polite' : 'off'}
          aria-label="Reasoning content"
        >
          {isStreaming ? (
            <div className="space-y-2" aria-hidden="true">
              <div className="flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--colorWarning,#faad14)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--colorWarning,#faad14)]"></span>
                </span>
                <span className="text-xs text-[var(--colorTextTertiary,#8c8c8c)]">
                  Processing...
                </span>
              </div>
            </div>
          ) : (
            <div className="whitespace-pre-wrap animate-fade-in">
              {content}
            </div>
          )}
        </div>
      )}
    </details>
  );
}

export default Reasoning;
