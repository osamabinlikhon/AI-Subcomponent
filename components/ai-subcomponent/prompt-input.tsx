import React from 'react';
import { cn } from '../index';

// Prompt Input Component - Implements RICH paradigm's Intention and Hybrid UI
// I (Intention): Helps users express their needs clearly
// H (Hybrid UI): Balances text input with GUI controls
// A11y: Full keyboard navigation and screen reader support
// Performance: Optimized for rapid input without blocking

export interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  onStop?: () => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  
  // RICH: Intention - Input guidance and suggestions
  suggestions?: string[];
  onSuggestionClick?: (suggestion: string) => void;
  showSuggestions?: 'always' | 'focus' | 'never';
  suggestionDirection?: 'up' | 'down';
  
  // RICH: Hybrid UI - Enhanced input controls
  attachments?: Array<{
    id: string;
    name: string;
    type: string;
    url?: string;
  }>;
  onAttach?: () => void;
  onRemoveAttachment?: (id: string) => void;
  maxAttachments?: number;
  
  // Model selection - RICH: Intention awareness
  availableModels?: Array<{
    id: string;
    name: string;
    description?: string;
  }>;
  selectedModel?: string;
  onModelChange?: (modelId: string) => void;
  showModelSelector?: boolean;
  
  // Action buttons
  submitButtonText?: string;
  showSubmitButton?: boolean;
  showStopButton?: boolean;
  stopButtonText?: string;
  
  // Custom actions
  actions?: React.ReactNode;
  
  // A11y: Accessibility props
  ariaLabel?: string;
  ariaDescribedBy?: string;
  
  // Performance: Debounce settings
  debounceChange?: number;
  
  className?: string;
}

export function PromptInput({
  value,
  onChange,
  onSubmit,
  onStop,
  placeholder = 'Ask AI anything...',
  disabled = false,
  loading = false,
  suggestions = [],
  onSuggestionClick,
  showSuggestions = 'focus',
  suggestionDirection = 'up',
  attachments = [],
  onAttach,
  onRemoveAttachment,
  maxAttachments = 5,
  availableModels = [],
  selectedModel,
  onModelChange,
  showModelSelector = false,
  submitButtonText = 'Send',
  showSubmitButton = true,
  showStopButton = true,
  stopButtonText = 'Stop',
  actions,
  ariaLabel = 'Message input',
  ariaDescribedBy,
  debounceChange,
  className,
}: PromptInputProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const [showSuggestionsList, setShowSuggestionsList] = React.useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = React.useState(-1);
  const [isComposing, setIsComposing] = React.useState(false);
  
  // Auto-resize textarea - Performance: Only update when needed
  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [value]);

  // Keyboard navigation - A11y: Full keyboard support
  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Cmd/Ctrl + Enter to submit (A11y)
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (value.trim() && !disabled && !loading) {
        onSubmit(value.trim());
      }
      return;
    }

    // Handle suggestion navigation with arrow keys
    if (suggestions.length > 0 && showSuggestionsList) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveSuggestionIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSuggestionIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        return;
      }
      if (e.key === 'Enter') {
        if (activeSuggestionIndex >= 0) {
          e.preventDefault();
          handleSuggestionClick(suggestions[activeSuggestionIndex]);
        } else if (!isComposing) {
          e.preventDefault();
          if (value.trim() && !disabled && !loading) {
            onSubmit(value.trim());
          }
        }
        return;
      }
      if (e.key === 'Escape') {
        setShowSuggestionsList(false);
        setActiveSuggestionIndex(-1);
        return;
      }
    }

    // Shift+Enter for new line
    if (e.key === 'Enter' && e.shiftKey) {
      return; // Allow default behavior
    }
  };

  const handleSubmit = () => {
    if (value.trim() && !disabled && !loading) {
      onSubmit(value.trim());
      // Clear suggestions after submission
      setShowSuggestionsList(false);
      setActiveSuggestionIndex(-1);
    }
  };

  const handleStop = () => {
    onStop?.();
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSuggestionClick?.(suggestion);
    onChange(suggestion);
    setShowSuggestionsList(false);
    setActiveSuggestionIndex(-1);
    textareaRef.current?.focus();
  };

  const handleAttach = () => {
    if (attachments.length < maxAttachments) {
      onAttach?.();
    }
  };

  const handleCompositionStart = () => {
    setIsComposing(true);
  };

  const handleCompositionEnd = () => {
    setIsComposing(false);
  };

  const isSubmitDisabled = !value.trim() || disabled;
  const canAttach = onAttach && attachments.length < maxAttachments;

  // Calculate suggestions position
  const suggestionsPositionClass = suggestionDirection === 'up' 
    ? 'bottom-full left-0 right-0 mb-1' 
    : 'top-full left-0 right-0 mt-1';

  return (
    <div 
      className={cn('flex flex-col gap-2 p-4 border-t border-[var(--colorBorder,#d9d9d9)]', className)}
      role="form"
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
    >
      {/* Attachments display - RICH: Hybrid UI */}
      {attachments.length > 0 && (
        <div 
          className="flex flex-wrap gap-2" 
          role="list" 
          aria-label="Attached files"
        >
          {attachments.map((attachment) => (
            <div
              key={attachment.id}
              className="flex items-center gap-2 px-3 py-1.5 bg-[var(--colorFillAlter,#fafafa)] rounded-lg text-sm"
              role="listitem"
            >
              <svg className="w-4 h-4 text-[var(--colorTextSecondary,#8c8c8c)]" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
              <span className="truncate max-w-[200px]">{attachment.name}</span>
              <button
                onClick={() => onRemoveAttachment?.(attachment.id)}
                className="text-[var(--colorTextTertiary,#8c8c8c)] hover:text-[var(--colorText,#262626)] transition-colors"
                aria-label={`Remove ${attachment.name}`}
              >
                <svg className="w-4 h-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Model selector - RICH: Intention awareness */}
      {showModelSelector && availableModels.length > 0 && (
        <div className="flex items-center gap-2">
          <label htmlFor="model-selector" className="sr-only">Select AI model</label>
          <select
            id="model-selector"
            value={selectedModel || availableModels[0]?.id}
            onChange={(e) => onModelChange?.(e.target.value)}
            className="px-3 py-1.5 text-sm border border-[var(--colorBorder,#d9d9d9)] rounded-lg bg-white 
                       focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]
                       disabled:bg-[var(--colorFillAlter,#fafafa)] disabled:cursor-not-allowed"
            aria-label="Select AI model"
            disabled={disabled}
          >
            {availableModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}{model.description ? ` - ${model.description}` : ''}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Main input area - RICH: Intention expression */}
      <div className="flex items-end gap-2">
        {/* Attachment button */}
        {onAttach && (
          <button
            onClick={handleAttach}
            disabled={!canAttach || disabled}
            className={cn(
              'p-2.5 text-[var(--colorTextTertiary,#8c8c8c)] hover:text-[var(--colorText,#262626)]',
              'hover:bg-[var(--colorFillAlter,#fafafa)] rounded-xl transition-colors',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]',
              'active:scale-95 transform transition-transform'
            )}
            title="Attach file"
            aria-label="Attach a file"
            aria-disabled={!canAttach || disabled}
          >
            <svg className="w-5 h-5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
          </button>
        )}

        {/* Textarea with suggestions */}
        <div className="relative flex-1">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => showSuggestions === 'always' && setShowSuggestionsList(true)}
            onBlur={() => setTimeout(() => setShowSuggestionsList(false), 200)}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              'w-full px-4 py-3 border border-[var(--colorBorder,#d9d9d9)] rounded-xl',
              'resize-none focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]',
              'focus:border-transparent disabled:bg-[var(--colorFillAlter,#fafafa)]',
              'disabled:cursor-not-allowed transition-all duration-200',
              'placeholder:text-[var(--colorTextTertiary,#bfbfbf)]'
            )}
            rows={1}
            aria-autocomplete="list"
            aria-controls="suggestions-list"
            aria-expanded={showSuggestionsList && suggestions.length > 0}
            aria-activedescendant={
              activeSuggestionIndex >= 0 ? `suggestion-${activeSuggestionIndex}` : undefined
            }
          />

          {/* Suggestions dropdown - A11y: Keyboard navigable */}
          {showSuggestionsList && suggestions.length > 0 && (
            <div 
              id="suggestions-list"
              className={cn(
                'absolute z-50 bg-white border border-[var(--colorBorder,#d9d9d9)] rounded-lg shadow-lg',
                'overflow-hidden',
                suggestionsPositionClass
              )}
              role="listbox"
              aria-label="Suggestions"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  id={`suggestion-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={cn(
                    'w-full px-4 py-2.5 text-left text-sm transition-colors duration-150',
                    'hover:bg-[var(--colorPrimaryBg,#e6f7ff)]',
                    'focus:outline-none focus:bg-[var(--colorPrimaryBg,#e6f7ff)]',
                    'active:bg-[var(--colorPrimaryBgHover,#bae0ff)]',
                    activeSuggestionIndex === index && 'bg-[var(--colorPrimaryBg,#e6f7ff)]'
                  )}
                  role="option"
                  aria-selected={activeSuggestionIndex === index}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action buttons - RICH: Hybrid UI with loading and Stop states */}
        <div className="flex items-center gap-2">
          {/* Stop Generating button - A11y: Clear state with icon and text */}
          {loading && showStopButton && (
            <button
              onClick={handleStop}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2.5',
                'bg-[var(--colorErrorBg,#fff2f0)] text-[var(--colorError,#ff4d4f)]',
                'rounded-xl hover:bg-[var(--colorErrorBgHover,#ffccc7)] transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-[var(--colorError,#ff4d4f)]',
                'active:scale-95 transform transition-transform'
              )}
              title={stopButtonText}
              aria-label={stopButtonText}
            >
              <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium hidden sm:inline">{stopButtonText}</span>
            </button>
          )}

          {/* Submit button */}
          {!loading && showSubmitButton && (
            <button
              onClick={handleSubmit}
              disabled={isSubmitDisabled}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2.5 rounded-xl transition-all duration-200',
                !isSubmitDisabled
                  ? 'bg-[var(--colorPrimary,#1677ff)] text-white hover:bg-[var(--colorPrimaryHover,#4096ff)]'
                  : 'bg-[var(--colorFillAlter,#fafafa)] text-[var(--colorTextTertiary,#bfbfbf)] cursor-not-allowed',
                'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]',
                !isSubmitDisabled && 'active:scale-95 transform'
              )}
              title={submitButtonText}
              aria-label={submitButtonText}
              aria-disabled={isSubmitDisabled}
            >
              <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
              <span className="text-sm font-medium hidden sm:inline">{submitButtonText}</span>
            </button>
          )}

          {/* Custom actions */}
          {actions}
        </div>
      </div>

      {/* Suggestions chips - RICH: Intention guidance (reduces "empty box" syndrome) */}
      {!loading && suggestions.length > 0 && showSuggestions === 'always' && (
        <div 
          className="flex flex-wrap gap-2" 
          role="group" 
          aria-label="Suggested prompts"
        >
          {suggestions.slice(0, 4).map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={cn(
                'px-3 py-1.5 text-sm text-[var(--colorTextSecondary,#8c8c8c)]',
                'bg-[var(--colorFillAlter,#fafafa)] rounded-full',
                'hover:bg-[var(--colorPrimaryBg,#e6f7ff)] hover:text-[var(--colorPrimary,#1677ff)]',
                'transition-colors duration-200',
                'focus:outline-none focus:ring-2 focus:ring-[var(--colorPrimary,#1677ff)]'
              )}
              aria-label={`Use suggestion: ${suggestion}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
      
      {/* A11y: Keyboard shortcut hint */}
      <div className="text-xs text-[var(--colorTextTertiary,#bfbfbf)]">
        <kbd className="px-1.5 py-0.5 bg-[var(--colorFillAlter,#fafafa)] rounded border border-[var(--colorBorder,#d9d9d9)] font-mono text-[10px]">
          ⌘
        </kbd>
        <span className="ml-1">+ </span>
        <kbd className="px-1.5 py-0.5 bg-[var(--colorFillAlter,#fafafa)] rounded border border-[var(--colorBorder,#d9d9d9)] font-mono text-[10px]">
          Enter
        </kbd>
        <span className="ml-1">to send</span>
      </div>
    </div>
  );
}

export default PromptInput;
