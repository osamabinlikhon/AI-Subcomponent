import React from 'react';
import { cn, DESIGN_TOKENS } from '../index';

// Chain of Thought Component - Implements RICH paradigm's Conversation clarity
// C (Conversation): Shows step-by-step reasoning process for transparency
// A11y: Provides accessibility for step-by-step reasoning display
// Performance: Optimized for streaming updates

export interface ThoughtStep {
  id: string;
  content: string;
  status: 'pending' | 'thinking' | 'complete' | 'error';
  timestamp?: Date;
}

export interface ChainOfThoughtProps {
  steps: ThoughtStep[];
  currentStep?: string;
  variant?: 'default' | 'numbered' | 'bulleted';
  showTimestamps?: boolean;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  
  // A11y: Accessibility props
  ariaLabel?: string;
  showStatusLabels?: boolean;
  
  className?: string;
}

export function ChainOfThought({
  steps,
  currentStep,
  variant = 'numbered',
  showTimestamps = false,
  collapsible = true,
  defaultExpanded = true,
  ariaLabel = 'Chain of thought reasoning steps',
  showStatusLabels = true,
  className,
}: ChainOfThoughtProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  // A11y: Status icons with labels (never color-only)
  const statusIcons = {
    pending: (
      <svg className="w-4 h-4 text-[var(--colorTextTertiary,#bfbfbf)]" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" strokeWidth="2" />
      </svg>
    ),
    thinking: (
      <span className="flex gap-0.5" aria-label="Thinking">
        <span className="w-1.5 h-1.5 bg-[var(--colorWarning,#faad14)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} aria-hidden="true" />
        <span className="w-1.5 h-1.5 bg-[var(--colorWarning,#faad14)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} aria-hidden="true" />
        <span className="w-1.5 h-1.5 bg-[var(--colorWarning,#faad14)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} aria-hidden="true" />
      </span>
    ),
    complete: (
      <svg className="w-5 h-5 text-[var(--colorSuccess,#52c41a)]" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5 text-[var(--colorError,#ff4d4f)]" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
    ),
  };

  const statusLabels = {
    pending: 'Pending',
    thinking: 'Thinking',
    complete: 'Complete',
    error: 'Error',
  };

  const variantClasses = {
    numbered: 'list-decimal',
    bulleted: 'list-disc',
  };

  const formatTime = (date?: Date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false,
    }).format(date);
  };

  // Calculate progress percentage
  const completedSteps = steps.filter(s => s.status === 'complete').length;
  const progress = steps.length > 0 ? (completedSteps / steps.length) * 100 : 0;

  if (!steps.length && !currentStep) return null;

  return (
    <div 
      className={cn('my-3', className)}
      role="log"
      aria-label={ariaLabel}
      aria-live="polite"
      aria-atomic="false"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-[var(--colorText,#262626)] flex items-center gap-2">
            <svg 
              className="w-4 h-4 text-[var(--colorWarning,#faad14)]" 
              aria-hidden="true" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Chain of Thought
          </h4>
          
          {/* Progress indicator */}
          <span className="text-xs text-[var(--colorTextTertiary,#8c8c8c)]">
            {completedSteps}/{steps.length} steps
          </span>
        </div>
        
        {collapsible && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={cn(
              'text-xs text-[var(--colorTextTertiary,#8c8c8c)]',
              'hover:text-[var(--colorText,#262626)] transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]',
              'px-2 py-1 rounded hover:bg-[var(--colorFillAlter,#fafafa)]'
            )}
            aria-label={isExpanded ? 'Collapse reasoning steps' : 'Expand reasoning steps'}
            aria-expanded={isExpanded}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-[var(--colorTextTertiary,#8c8c8c)] mb-1">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div 
          className="w-full h-1.5 bg-[var(--colorFillAlter,#fafafa)] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Reasoning progress"
        >
          <div
            className="h-full bg-[var(--colorPrimary,#1677ff)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Steps list */}
      {isExpanded && (
        <ol 
          className={cn('space-y-2.5 pl-5', variantClasses[variant])}
          role="list"
          aria-label="Reasoning steps"
        >
          {steps.map((step, index) => (
            <li
              key={step.id}
              className={cn(
                'flex items-start gap-2.5 text-sm',
                'transition-colors duration-200',
                step.status === 'thinking' && 'text-[var(--colorWarning,#d48806)]',
                step.status === 'error' && 'text-[var(--colorError,#ff4d4f)]'
              )}
              role="listitem"
              aria-label={`Step ${index + 1}: ${step.content.slice(0, 50)}... - ${statusLabels[step.status]}`}
            >
              {/* Status icon with label - A11y */}
              <span 
                className="flex-shrink-0 mt-0.5" 
                aria-hidden="true"
                role="presentation"
              >
                {statusIcons[step.status]}
              </span>
              
              {/* Step content */}
              <div className="flex-1 min-w-0">
                <span className={step.status === 'complete' ? 'text-[var(--colorText,#262626)]' : ''}>
                  {step.content}
                </span>

                {/* Status label and timestamp */}
                {showStatusLabels && (
                  <div className="flex items-center gap-2 mt-0.5">
                    <span 
                      className={cn(
                        'text-xs px-1.5 py-0.5 rounded',
                        step.status === 'pending' && 'bg-[var(--colorFillAlter,#fafafa)] text-[var(--colorTextTertiary,#8c8c8c)]',
                        step.status === 'thinking' && 'bg-[var(--colorWarningBg,#fff7e6)] text-[var(--colorWarning,#d48806)]',
                        step.status === 'complete' && 'bg-[var(--colorSuccessBg,#f6ffed)] text-[var(--colorSuccess,#52c41a)]',
                        step.status === 'error' && 'bg-[var(--colorErrorBg,#fff2f0)] text-[var(--colorError,#ff4d4f)]'
                      )}
                      aria-label={`Status: ${statusLabels[step.status]}`}
                    >
                      {statusLabels[step.status]}
                    </span>
                    
                    {showTimestamps && step.timestamp && (
                      <time 
                        className="text-xs text-[var(--colorTextTertiary,#8c8c8c)]"
                        dateTime={step.timestamp.toISOString()}
                      >
                        {formatTime(step.timestamp)}
                      </time>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}

          {/* Current thinking step - A11y: aria-live for streaming */}
          {currentStep && (
            <li 
              className="flex items-start gap-2.5 text-sm text-[var(--colorWarning,#d48806)]"
              role="listitem"
              aria-current="step"
              aria-label={`Currently thinking: ${currentStep}`}
            >
              <span className="flex-shrink-0 mt-0.5" aria-hidden="true">
                {statusIcons.thinking}
              </span>
              <span className="animate-pulse">{currentStep}</span>
            </li>
          )}
        </ol>
      )}
    </div>
  );
}

export default ChainOfThought;
