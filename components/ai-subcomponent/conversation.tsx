import React from 'react';
import { cn } from '../index';

// Conversation Component - Core chat container implementing RICH paradigm
// C (Conversation): Ensures clear communication flow
// H (Hybrid UI): Balances chat and action functionalities
// A11y: Provides aria-live regions for streaming content
// re Performance: Optimizes-renders for streaming updates

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: Date;
  status?: 'streaming' | 'complete' | 'error';
  reasoning?: string;
  sources?: Array<{
    id: string;
    title: string;
    url?: string;
  }>;
}

export interface ConversationProps {
  messages: Message[];
  className?: string;
  onScrollToBottom?: () => void;
  showScrollButton?: boolean;
  scrollButtonPosition?: 'left' | 'right';
  welcomeComponent?: React.ReactNode;
  emptyComponent?: React.ReactNode;
  loadingComponent?: React.ReactNode;
  /** Enable optimistic UI updates for immediate message display */
  optimisticUpdates?: boolean;
  /** Custom aria-label for the conversation container */
  ariaLabel?: string;
}

export function Conversation({
  messages,
  className,
  onScrollToBottom,
  showScrollButton = true,
  scrollButtonPosition = 'right',
  welcomeComponent,
  emptyComponent,
  loadingComponent,
  optimisticUpdates = true,
  ariaLabel = 'AI Conversation',
}: ConversationProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = React.useState(true);
  const [showScrollHint, setShowScrollHint] = React.useState(false);
  const prevMessagesLength = React.useRef(messages.length);

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = 'smooth') => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior,
    });
    onScrollToBottom?.();
  }, [onScrollToBottom]);

  const handleScroll = React.useCallback(() => {
    if (!containerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    const atBottom = scrollHeight - scrollTop - clientHeight < 50;
    const shouldShowHint = scrollTop > 100 && !atBottom;
    
    setIsAtBottom(atBottom);
    setShowScrollHint(shouldShowHint);
  }, []);

  // Performance: Only scroll on new messages, not during streaming updates
  React.useEffect(() => {
    const isNewMessage = messages.length > prevMessagesLength.current;
    prevMessagesLength.current = messages.length;
    
    if (isNewMessage && isAtBottom) {
      scrollToBottom('auto');
    }
  }, [messages.length, isAtBottom, scrollToBottom]);

  const scrollButtonClass = cn(
    'fixed bottom-4 z-50 transition-all duration-300 ease-out',
    scrollButtonPosition === 'left' ? 'left-4' : 'right-4',
    showScrollHint ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
  );

  if (messages.length === 0 && emptyComponent) {
    return (
      <div 
        className={cn('flex flex-col h-full', className)}
        role="region"
        aria-label={ariaLabel}
      >
        {emptyComponent}
      </div>
    );
  }

  return (
    <div 
      className={cn('relative flex flex-col h-full', className)}
      role="log"
      aria-live="polite"
      aria-label={ariaLabel}
      aria-atomic="false"
    >
      {/* RICH: Hybrid UI - Chat area with potential for GUI elements */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto scroll-smooth"
        tabIndex={0}
        role="feed"
        aria-label="Message list"
      >
        <div className="flex flex-col min-h-full p-4 space-y-4">
          {/* Welcome state for new users - RICH: Awaken stage */}
          {messages.length === 0 && welcomeComponent && (
            <div className="flex-1 flex items-center justify-center">
              {welcomeComponent}
            </div>
          )}

          {/* Message rendering with proper role differentiation */}
          {messages.map((message, index) => {
            const isLastMessage = index === messages.length - 1;
            const isStreaming = message.status === 'streaming';
            
            return (
              <article
                key={message.id}
                className={cn(
                  'flex w-full',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
                role="article"
                aria-label={`${message.role} message`}
                aria-current={isStreaming ? 'true' : undefined}
              >
                <div
                  className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-3 transition-all duration-300',
                    message.role === 'user'
                      ? 'bg-[var(--colorPrimary,#1677ff)] text-white' // Use design token
                      : 'bg-gray-100 text-gray-900'
                  )}
                >
                  {/* Accessibility: Status indicator using icon and text */}
                  {isStreaming && (
                    <div className="flex items-center gap-2 mb-2 text-sm opacity-75" aria-live="polite">
                      <span 
                        className="inline-flex items-center gap-1.5"
                        aria-label="Generating response"
                      >
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
                        </span>
                        Generating...
                      </span>
                    </div>
                  )}
                  
                  {/* A11y: Ensure contrast ratio 4.5:1 for text */}
                  <div className={cn(
                    'whitespace-pre-wrap',
                    message.role === 'user' ? 'text-white' : 'text-gray-900'
                  )}>
                    {message.content}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Loading indicator during streaming - RICH: Confirmation stage */}
          {messages[messages.length - 1]?.status === 'streaming' && loadingComponent && (
            <div 
              className="flex justify-start"
              role="status"
              aria-live="polite"
              aria-label="AI is responding"
            >
              {loadingComponent}
            </div>
          )}
        </div>
      </div>

      {/* Scroll to bottom button - Accessibility with keyboard navigation */}
      {showScrollButton && (
        <button
          onClick={() => scrollToBottom()}
          className={cn(
            scrollButtonClass,
            'p-2.5 rounded-full bg-[var(--colorPrimary,#1677ff)] text-white shadow-lg',
            'hover:bg-[var(--colorPrimaryHover,#4096ff)] transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--colorPrimary,#1677ff)]',
            'active:scale-95 transform transition-transform'
          )}
          aria-label="Scroll to bottom of conversation"
          aria-describedby="scroll-hint"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

export default Conversation;
