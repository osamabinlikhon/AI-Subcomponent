import React from 'react';
import { cn } from '../index';

// Open In Chat Component - Implements RICH paradigm's Conversation
// C (Conversation): Open message in chat interface button

export interface OpenInChatProps {
  messageId?: string;
  label?: string;
  variant?: 'default' | 'icon-only' | 'compact';
  onClick?: () => void;
  className?: string;
}

export function OpenInChat({
  messageId,
  label = 'Open in chat',
  variant = 'default',
  onClick,
  className,
}: OpenInChatProps) {
  if (variant === 'icon-only') {
    return (
      <button
        onClick={onClick}
        className={cn(
          'p-2 text-gray-400 hover:text-[#1677ff] hover:bg-blue-50 rounded-lg transition-colors',
          className
        )}
        title={label}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      </button>
    );
  }

  if (variant === 'compact') {
    return (
      <button
        onClick={onClick}
        className={cn(
          'inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#1677ff] transition-colors',
          className
        )}
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
        <span>Chat</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600',
        'bg-gray-100 hover:bg-blue-50 hover:text-[#1677ff] rounded-lg transition-colors',
        className
      )}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}

export default OpenInChat;
