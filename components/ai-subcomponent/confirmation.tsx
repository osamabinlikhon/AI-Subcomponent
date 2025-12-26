import React from 'react';
import { cn } from '../index';

// Confirmation Component - Implements RICH paradigm's Hybrid UI and Intention
// H (Hybrid UI): Tool execution approval workflows
// I (Intention): User consent for AI actions

export interface ConfirmationProps {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: 'default' | 'warning' | 'danger';
  showDetails?: boolean;
  details?: React.ReactNode;
  className?: string;
}

export function Confirmation({
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  variant = 'default',
  showDetails = false,
  details,
  className,
}: ConfirmationProps) {
  const variantConfig = {
    default: {
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      confirmButton: 'bg-[#1677ff] hover:bg-[#4096ff]',
    },
    warning: {
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      confirmButton: 'bg-orange-500 hover:bg-orange-600',
    },
    danger: {
      icon: (
        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      confirmButton: 'bg-red-500 hover:bg-red-600',
    },
  };

  const config = variantConfig[variant];

  return (
    <div className={cn('p-4 border border-gray-200 rounded-lg bg-white shadow-sm', className)}>
      <div className="flex gap-3">
        {/* Icon */}
        <div className="flex-shrink-0">{config.icon}</div>

        {/* Content */}
        <div className="flex-1">
          <h4 className="text-sm font-medium text-gray-900 mb-1">{title}</h4>
          <p className="text-sm text-gray-600 mb-3">{message}</p>

          {/* Details */}
          {showDetails && details && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg">
              {details}
            </div>
          )}

          {/* Actions - RICH: Hybrid UI */}
          <div className="flex items-center gap-2">
            <button
              onClick={onCancel}
              className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {cancelText}
            </button>
            <button
              onClick={onConfirm}
              className={cn(
                'px-3 py-1.5 text-sm text-white rounded-lg transition-colors',
                config.confirmButton
              )}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Confirmation;
