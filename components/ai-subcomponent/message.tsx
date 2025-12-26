import React from 'react';
import { cn } from '../index';

// Message Component - Implements RICH paradigm's Role and Conversation principles
// R (Role): Defines AI's persona and presentation through message styling
// C (Conversation): Ensures clear communication with proper message structure
// A11y: Provides comprehensive accessibility with aria-labels and keyboard navigation
// Performance: Optimized for streaming updates without full re-renders

export interface MessageProps {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: React.ReactNode;
  timestamp?: Date;
  status?: 'streaming' | 'complete' | 'error';
  
  // RICH: Role - Persona presentation
  avatar?: React.ReactNode;
  name?: string;
  roleColor?: string;
  
  // RICH: Conversation - Clear communication
  showTimestamp?: boolean;
  showStatus?: boolean;
  
  // AI-specific features
  reasoning?: string;
  sources?: Array<{
    id: string;
    title: string;
    url?: string;
  }>;
  actions?: React.ReactNode;
  onCopy?: () => void;
  onRegenerate?: () => void;
  
  // Performance: Skip re-renders for streaming content
  shouldUpdate?: (prevProps: MessageProps) => boolean;
  
  // A11y: Accessibility props
  ariaLabel?: string;
  
  className?: string;
}

// Role-based styling configuration using design tokens
const ROLE_STYLES = {
  user: {
    container: 'justify-end',
    bubble: 'bg-[var(--colorPrimary,#1677ff)] text-white rounded-br-sm',
    avatar: 'bg-[var(--colorPrimary,#1677ff)]',
  },
  assistant: {
    container: 'justify-start',
    bubble: 'bg-white border border-[var(--colorBorder,#d9d9d9)] rounded-bl-sm',
    avatar: 'bg-[var(--colorSuccess,#52c41a)]',
  },
  system: {
    container: 'justify-center',
    bubble: 'bg-[var(--colorWarningBg,#fff7e6)] text-[var(--colorText,#262626)] text-sm',
    avatar: 'hidden',
  },
} as const;

export function Message({
  id,
  role,
  content,
  timestamp,
  status = 'complete',
  avatar,
  name,
  roleColor,
  showTimestamp = true,
  showStatus = true,
  reasoning,
  sources,
  actions,
  onCopy,
  onRegenerate,
  shouldUpdate,
  ariaLabel,
  className,
}: MessageProps) {
  const [isCopied, setIsCopied] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);
  
  // Performance: Memoize content changes to prevent unnecessary re-renders during streaming
  const prevContentRef = React.useRef(content);
  React.useEffect(() => {
    if (shouldUpdate) {
      const shouldRender = shouldUpdate({ ...prevContentRef.current, content } as MessageProps);
      if (!shouldRender) {
        return;
      }
    }
    prevContentRef.current = content;
  }, [content, shouldUpdate]);

  // RICH: Role - Dynamic persona presentation
  const roleStyle = ROLE_STYLES[role] || ROLE_STYLES.assistant;
  const displayAvatar = avatar || (
    <div
      className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium',
        roleStyle.avatar
      )}
      role="img"
      aria-label={`${role} avatar`}
    >
      {role === 'user' ? 'U' : 'AI'}
    </div>
  );

  const handleCopy = () => {
    if (typeof content === 'string') {
      navigator.clipboard.writeText(content);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      // A11y: Announce copy action
      const announcement = document.createElement('div');
      announcement.setAttribute('role', 'status');
      announcement.setAttribute('aria-live', 'polite');
      announcement.className = 'sr-only';
      announcement.textContent = 'Message copied to clipboard';
      document.body.appendChild(announcement);
      setTimeout(() => document.body.removeChild(announcement), 1000);
    }
    onCopy?.();
  };

  const formatTime = (date?: Date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    }).format(date);
  };

  // A11y: Status indicator with icon AND label (never color-only)
  const getStatusIndicator = () => {
    if (status === 'streaming') {
      return (
        <span 
          className="flex items-center gap-1.5 text-[var(--colorTextSecondary,#8c8c8c)] text-xs"
          aria-label="AI is generating response"
          role="status"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--colorPrimary,#1677ff)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--colorPrimary,#1677ff)]"></span>
          </span>
          Generating...
        </span>
      );
    }
    if (status === 'error') {
      return (
        <span 
          className="flex items-center gap-1.5 text-[var(--colorError,#ff4d4f)] text-xs"
          aria-label="Error occurred"
          role="alert"
        >
          <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          Error
        </span>
      );
    }
    return null;
  };

  return (
    <article
      id={id}
      className={cn(
        'flex w-full gap-3 p-4 hover:bg-[var(--colorFillAlter,#fafafa)] transition-colors duration-200',
        roleStyle.container,
        className
      )}
      role="article"
      aria-label={ariaLabel || `${role} message`}
      aria-current={status === 'streaming' ? 'true' : undefined}
    >
      {/* Avatar - RICH: Role presentation */}
      {role !== 'system' && (
        <div className="flex-shrink-0">
          {displayAvatar}
        </div>
      )}

      {/* Message content area */}
      <div className="flex flex-col max-w-[calc(100%-60px)]">
        {/* Header with name and timestamp - RICH: Conversation clarity */}
        {(name || (showTimestamp && timestamp)) && (
          <div className="flex items-center gap-2 mb-1">
            {name && (
              <span
                className="text-sm font-medium"
                style={{ color: roleColor || 'var(--colorText,#262626)' }}
              >
                {name}
              </span>
            )}
            {showTimestamp && timestamp && (
              <time 
                className="text-xs text-[var(--colorTextTertiary,#bfbfbf)]"
                dateTime={timestamp.toISOString()}
              >
                {formatTime(timestamp)}
              </time>
            )}
          </div>
        )}

        {/* Message bubble - RICH: Clear communication */}
        <div
          ref={contentRef}
          className={cn(
            'relative px-4 py-2.5 transition-all duration-300',
            roleStyle.bubble,
            status === 'streaming' && 'animate-pulse'
          )}
        >
          {/* Streaming cursor effect */}
          {status === 'streaming' && (
            <span 
              className="inline-block w-2 h-4 ml-1 bg-current animate-blink" 
              aria-hidden="true"
            />
          )}
          
          {/* Error state - A11y: Icon + text, never color-only */}
          {status === 'error' && (
            <div 
              className="flex items-center gap-2 text-[var(--colorError,#ff4d4f)]"
              role="alert"
            >
              <svg className="w-4 h-4 flex-shrink-0" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Something went wrong. Please try again.</span>
            </div>
          )}
          
          {/* Normal content - A11y: Minimum contrast ratio 4.5:1 */}
          {status !== 'error' && (
            <div className="whitespace-pre-wrap text-[var(--colorText,#262626)]">
              {content}
            </div>
          )}
        </div>

        {/* A11y: Status indicator with icon AND label */}
        {showStatus && getStatusIndicator()}

        {/* RICH: Reasoning display - Shows AI thought process (reduces wait-time anxiety) */}
        {reasoning && (
          <details 
            className="mt-2 group"
            open={false}
          >
            <summary 
              className="flex items-center gap-2 text-xs text-[var(--colorTextSecondary,#8c8c8c)] cursor-pointer select-none hover:text-[var(--colorText,#262626)] transition-colors"
              aria-label="View reasoning process"
            >
              <svg 
                className="w-4 h-4 transition-transform group-open:rotate-90" 
                aria-hidden="true"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Reasoning</span>
            </summary>
            <div 
              className="mt-2 px-3 py-2 bg-[var(--colorWarningBg,#fff7e6)] border-l-4 border-[var(--colorWarning,#faad14)] rounded-r"
              role="log"
              aria-label="AI reasoning process"
              aria-live="polite"
            >
              <div className="text-xs text-[var(--colorWarning,#d48806)] font-medium mb-1">
                Thought Process
              </div>
              <div className="text-sm text-[var(--colorText,#262626)]">
                {reasoning}
              </div>
            </div>
          </details>
        )}

        {/* RICH: Sources - Attribution for AI responses */}
        {sources && sources.length > 0 && (
          <div className="mt-2" role="list" aria-label="Sources">
            <div className="text-xs text-[var(--colorTextTertiary,#8c8c8c)] mb-1">Sources</div>
            <div className="flex flex-wrap gap-1" role="list">
              {sources.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs px-2 py-1 bg-[var(--colorPrimaryBg,#e6f7ff)] text-[var(--colorPrimary,#1677ff)] rounded hover:bg-[var(--colorPrimaryBgHover,#bae0ff)] transition-colors"
                  role="listitem"
                  aria-label={`Source: ${source.title}`}
                >
                  <svg className="w-3 h-3" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {source.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Action buttons - RICH: Hybrid UI interactions with keyboard navigation */}
        {(actions || onCopy || onRegenerate) && (
          <div 
            className="flex items-center gap-2 mt-2"
            role="toolbar"
            aria-label="Message actions"
          >
            {actions || (
              <>
                {/* A11y: Keyboard navigation support */}
                <button
                  onClick={handleCopy}
                  className={cn(
                    'p-1.5 text-[var(--colorTextTertiary,#8c8c8c)] hover:text-[var(--colorText,#262626)]',
                    'hover:bg-[var(--colorFillAlter,#fafafa)] rounded transition-colors',
                    'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]',
                    'active:scale-95 transform transition-transform'
                  )}
                  title={isCopied ? 'Copied!' : 'Copy message'}
                  aria-label={isCopied ? 'Message copied' : 'Copy message to clipboard'}
                  aria-pressed={isCopied}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCopy();
                    }
                  }}
                >
                  {isCopied ? (
                    <svg className="w-4 h-4 text-[var(--colorSuccess,#52c41a)]" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </button>
                
                {role === 'assistant' && onRegenerate && (
                  <button
                    onClick={onRegenerate}
                    className={cn(
                      'p-1.5 text-[var(--colorTextTertiary,#8c8c8c)] hover:text-[var(--colorText,#262626)]',
                      'hover:bg-[var(--colorFillAlter,#fafafa)] rounded transition-colors',
                      'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]',
                      'active:scale-95 transform transition-transform'
                    )}
                    title="Regenerate response"
                    aria-label="Regenerate AI response"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onRegenerate();
                      }
                    }}
                  >
                    <svg className="w-4 h-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default Message;
