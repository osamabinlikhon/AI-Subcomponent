import React from 'react';
import { cn } from '../index';

// Plan Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Plan and task planning display component

export interface PlanStep {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'active' | 'completed' | 'skipped';
  duration?: string;
}

export interface PlanProps {
  title?: string;
  description?: string;
  steps: PlanStep[];
  currentStep?: string;
  variant?: 'default' | 'numbered' | 'timeline';
  showDuration?: boolean;
  onStepClick?: (stepId: string) => void;
  className?: string;
}

export function Plan({
  title,
  description,
  steps,
  currentStep,
  variant = 'numbered',
  showDuration = true,
  onStepClick,
  className,
}: PlanProps) {
  const statusConfig = {
    pending: { color: 'text-gray-400', bg: 'bg-gray-100', icon: '○' },
    active: { color: 'text-blue-500', bg: 'bg-blue-100', icon: '◐' },
    completed: { color: 'text-green-500', bg: 'bg-green-100', icon: '✓' },
    skipped: { color: 'text-gray-400', bg: 'bg-gray-100', icon: '⊘' },
  };

  if (variant === 'timeline') {
    return (
      <div className={cn('space-y-4', className)}>
        {title && (
          <div>
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
            {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
          </div>
        )}

        <div className="relative pl-8">
          {/* Timeline line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gray-200" />

          {steps.map((step, index) => {
            const status = statusConfig[step.status];
            const isLast = index === steps.length - 1;

            return (
              <div key={step.id} className="relative pb-6 last:pb-0">
                {/* Timeline dot */}
                <div
                  className={cn(
                    'absolute left-[-1.25rem] top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs',
                    status.bg,
                    status.color
                  )}
                >
                  {status.icon}
                </div>

                {/* Content */}
                <div
                  className={cn(
                    'p-3 rounded-lg border transition-colors',
                    'hover:bg-gray-50',
                    step.status === 'active' && 'border-blue-200 bg-blue-50/50'
                  )}
                  onClick={() => onStepClick?.(step.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{step.title}</h4>
                      {step.description && (
                        <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
                      )}
                    </div>
                    {showDuration && step.duration && (
                      <span className="text-xs text-gray-400">{step.duration}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('border border-gray-200 rounded-lg overflow-hidden', className)}>
      {/* Header */}
      {(title || description) && (
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
          {title && <h3 className="text-sm font-medium text-gray-900">{title}</h3>}
          {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
        </div>
      )}

      {/* Steps */}
      <div className="divide-y divide-gray-100">
        {steps.map((step, index) => {
          const status = statusConfig[step.status];

          return (
            <div
              key={step.id}
              className={cn(
                'flex items-start gap-3 p-3 transition-colors',
                'hover:bg-gray-50',
                step.status === 'active' && 'bg-blue-50/50'
              )}
              onClick={() => onStepClick?.(step.id)}
            >
              {/* Number/Icon */}
              <div
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0',
                  status.bg,
                  status.color
                )}
              >
                {variant === 'numbered' ? (
                  <span>{index + 1}</span>
                ) : (
                  <span>{status.icon}</span>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900">{step.title}</h4>
                {step.description && (
                  <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
                )}
              </div>

              {/* Duration */}
              {showDuration && step.duration && (
                <span className="text-xs text-gray-400 flex-shrink-0">{step.duration}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Plan;
