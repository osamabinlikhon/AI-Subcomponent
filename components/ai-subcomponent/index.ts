/**
 * AI-Subcomponent Library
 * Built on top of shadcn/ui with Ant Design's RICH paradigm integration
 * 
 * Following Ant Design X Specifications for 2025:
 * - Accessibility (A11y): aria-live regions, 4.5:1 contrast, keyboard navigation
 * - Performance: Optimistic UI, streaming support, partial re-renders
 * - Interaction & Delight: ThoughtChain, Sender with loading/stop states, micro-interactions
 * - Layout & Design: ConfigProvider tokens, Workbench layout support
 * - Forms & Input: Client-side validation, prompt guidance
 * 
 * RICH Paradigm:
 * - R: Role - Defining AI's persona and presentation
 * - I: Intention - AI that understands and addresses user needs
 * - C: Conversation - Ensuring AI communicates clearly
 * - H: Hybrid UI - Balancing 'chat' and 'do' functionalities
 */

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility function for merging Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Ant Design X Design Tokens (ConfigProvider compatible)
export const DESIGN_TOKENS = {
  colors: {
    primary: 'var(--colorPrimary, #1677ff)',
    success: 'var(--colorSuccess, #52c41a)',
    warning: 'var(--colorWarning, #faad14)',
    error: 'var(--colorError, #ff4d4f)',
    info: 'var(--colorInfo, #1677ff)',
    text: 'var(--colorText, #262626)',
    textSecondary: 'var(--colorTextSecondary, #8c8c8c)',
    textTertiary: 'var(--colorTextTertiary, #bfbfbf)',
    border: 'var(--colorBorder, #d9d9d9)',
    fill: 'var(--colorFill, #f5f5f5)',
    fillAlter: 'var(--colorFillAlter, #fafafa)',
    primaryBg: 'var(--colorPrimaryBg, #e6f7ff)',
    primaryBgHover: 'var(--colorPrimaryBgHover, #bae0ff)',
    warningBg: 'var(--colorWarningBg, #fff7e6)',
    errorBg: 'var(--colorErrorBg, #fff2f0)',
    errorBgHover: 'var(--colorErrorBgHover, #ffccc7)',
  },
  spacing: {
    xs: 'var(--spacing-xs, 4px)',
    sm: 'var(--spacing-sm, 8px)',
    md: 'var(--spacing-md, 16px)',
    lg: 'var(--spacing-lg, 24px)',
    xl: 'var(--spacing-xl, 32px)',
  },
  borderRadius: {
    sm: 'var(--borderRadius-sm, 4px)',
    md: 'var(--borderRadius-md, 6px)',
    lg: 'var(--borderRadius-lg, 8px)',
    round: 'var(--borderRadius-round, 9999px)',
  },
  typography: {
    fontSize: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '20px',
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  transitions: {
    fast: '0.1s',
    normal: '0.2s',
    slow: '0.3s',
  },
  shadows: {
    small: 'var(--shadow-small, 0 1px 2px rgba(0, 0, 0, 0.05))',
    medium: 'var(--shadow-medium, 0 4px 6px -1px rgba(0, 0, 0, 0.1))',
    large: 'var(--shadow-large, 0 10px 15px -3px rgba(0, 0, 0, 0.1))',
  },
};

// RICH Paradigm Theme Configuration (using design tokens)
export const RICH_THEME = {
  colors: {
    primary: DESIGN_TOKENS.colors.primary,
    success: DESIGN_TOKENS.colors.success,
    warning: DESIGN_TOKENS.colors.warning,
    error: DESIGN_TOKENS.colors.error,
    role: {
      assistant: DESIGN_TOKENS.colors.primary,
      user: DESIGN_TOKENS.colors.text,
      system: DESIGN_TOKENS.colors.warningBg,
    },
  },
  spacing: DESIGN_TOKENS.spacing,
  borderRadius: DESIGN_TOKENS.borderRadius,
  transitions: DESIGN_TOKENS.transitions,
  shadows: DESIGN_TOKENS.shadows,
};

// Accessibility Utilities
export const A11Y = {
  // Create aria-live region for dynamic content
  createAriaLiveRegion: (content: string, priority: 'polite' | 'assertive' = 'polite') => {
    const region = document.createElement('div');
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', priority);
    region.setAttribute('aria-atomic', 'true');
    region.className = 'sr-only';
    region.textContent = content;
    document.body.appendChild(region);
    setTimeout(() => document.body.removeChild(region), 1000);
    return region;
  },

  // Focus management for modals/dialogs
  trapFocus: (container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    firstElement?.focus();

    return () => {
      container.removeEventListener('keydown', handleKeyDown);
    };
  },

  // Announce screen reader message
  announce: (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => document.body.removeChild(announcement), 1000);
  },

  // Check color contrast ratio
  getContrastRatio: (color1: string, color2: string): number => {
    const getLuminance = (hex: string) => {
      const rgb = parseInt(hex.slice(1), 16);
      const r = ((rgb >> 16) & 0xff) / 255;
      const g = ((rgb >> 8) & 0xff) / 255;
      const b = (rgb & 0xff) / 255;
      
      const toLinear = (c: number) => 
        c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      
      return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
    };

    const l1 = getLuminance(color1);
    const l2 = getLuminance(color2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    
    return (lighter + 0.05) / (darker + 0.05);
  },

  // Minimum contrast ratio requirement (4.5:1)
  MIN_CONTRAST_RATIO: 4.5,
};

// Performance Utilities
export const PERFORMANCE = {
  // Memoization helper for preventing unnecessary re-renders
  useMemoCompare: <T>(value: T, compare: (prev: T | undefined, current: T) => boolean) => {
    const previousRef = React.useRef<T | undefined>(undefined);
    const previous = previousRef.current;
    const isEqual = previous === undefined || !compare(previous, value);
    
    React.useEffect(() => {
      previousRef.current = value;
    });
    
    return isEqual ? previous : value;
  },

  // Debounce function for input handling
  debounce: <T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
  ): ((...args: Parameters<T>) => void) => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    
    return (...args: Parameters<T>) => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        func(...args);
      }, wait);
    };
  },

  // Throttle function for scroll events
  throttle: <T extends (...args: unknown[]) => unknown>(
    func: T,
    limit: number
  ): ((...args: Parameters<T>) => void) => {
    let inThrottle = false;
    
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => {
          inThrottle = false;
        }, limit);
      }
    };
  },

  // Lazy load component with intersection observer
  useLazyLoad: (options?: IntersectionObserverInit) => {
    const [isVisible, setIsVisible] = React.useState(false);
    const elementRef = React.useRef<HTMLElement>(null);

    React.useEffect(() => {
      const element = elementRef.current;
      if (!element) return;

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      }, options);

      observer.observe(element);
      return () => observer.disconnect();
    }, [options]);

    return { ref: elementRef, isVisible };
  },
};

// Keyboard Shortcut Utilities
export const KEYBOARD_SHORTCUTS = {
  SEND: ['Enter'] as const,
  SEND_MAC: ['Meta', 'Enter'] as const,
  SEND_WIN: ['Control', 'Enter'] as const,
  CANCEL: ['Escape'] as const,
  NAVIGATE_UP: ['ArrowUp'] as const,
  NAVIGATE_DOWN: ['ArrowDown'] as const,
  COPY: ['Control', 'c'] as const,
  SELECT_ALL: ['Control', 'a'] as const,
};

// Animation Utilities for Micro-interactions
export const ANIMATIONS = {
  fadeIn: 'fade-in 0.2s ease-out',
  fadeOut: 'fade-out 0.2s ease-in',
  slideUp: 'slide-up 0.3s ease-out',
  slideDown: 'slide-down 0.3s ease-out',
  scaleIn: 'scale-in 0.15s ease-out',
  pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  spin: 'spin 1s linear infinite',
};

// Component Registry with Lazy Loading
export const COMPONENT_REGISTRY = {
  // Core Components
  conversation: () => import('./conversation').then(m => m.Conversation),
  message: () => import('./message').then(m => m.Message),
  promptInput: () => import('./prompt-input').then(m => m.PromptInput),
  suggestion: () => import('./suggestion').then(m => m.Suggestion),
  
  // AI Reasoning Components
  reasoning: () => import('./reasoning').then(m => m.Reasoning),
  chainOfThought: () => import('./chain-of-thought').then(m => m.ChainOfThought),
  
  // Tool & Action Components
  tool: () => import('./tool').then(m => m.Tool),
  confirmation: () => import('./confirmation').then(m => m.Confirmation),
  task: () => import('./task').then(m => m.Task),
  
  // Content Display Components
  codeBlock: () => import('./code-block').then(m => m.CodeBlock),
  image: () => import('./image').then(m => m.Image),
  artifact: () => import('./artifact').then(m => m.Artifact),
  webPreview: () => import('./web-preview').then(m => m.WebPreview),
  
  // Reference & Citation Components
  sources: () => import('./sources').then(m => m.Sources),
  inlineCitation: () => import('./inline-citation').then(m => m.InlineCitation),
  context: () => import('./context').then(m => m.Context),
  
  // Loading & Feedback Components
  loader: () => import('./loader').then(m => m.Loader),
  shimmer: () => import('./shimmer').then(m => m.Shimmer),
  
  // Workflow Components
  canvas: () => import('./canvas').then(m => m.Canvas),
  node: () => import('./node').then(m => m.Node),
  edge: () => import('./edge').then(m => m.Edge),
  controls: () => import('./controls').then(m => m.Controls),
  panel: () => import('./panel').then(m => m.Panel),
  toolbar: () => import('./toolbar').then(m => m.Toolbar),
  connection: () => import('./connection').then(m => m.Connection),
  
  // Additional Components
  plan: () => import('./plan').then(m => m.Plan),
  queue: () => import('./queue').then(m => m.Queue),
  checkpoint: () => import('./checkpoint').then(m => m.Checkpoint),
  modelSelector: () => import('./model-selector').then(m => m.ModelSelector),
  openInChat: () => import('./open-in-chat').then(m => m.OpenInChat),
} as const;

// Type exports for all components
export type { ConversationProps, Message } from './conversation';
export type { MessageProps } from './message';
export type { PromptInputProps } from './prompt-input';
export type { SuggestionProps } from './suggestion';
export type { ReasoningProps } from './reasoning';
export type { ChainOfThoughtProps } from './chain-of-thought';
export type { ToolProps } from './tool';
export type { ConfirmationProps } from './confirmation';
export type { TaskProps } from './task';
export type { CodeBlockProps } from './code-block';
export type { ImageProps } from './image';
export type { ArtifactProps } from './artifact';
export type { WebPreviewProps } from './web-preview';
export type { SourcesProps } from './sources';
export type { InlineCitationProps } from './inline-citation';
export type { ContextProps } from './context';
export type { LoaderProps } from './loader';
export type { ShimmerProps } from './shimmer';
export type { CanvasProps } from './canvas';
export type { NodeProps } from './node';
export type { EdgeProps } from './edge';
export type { ControlsProps } from './controls';
export type { PanelProps } from './panel';
export type { ToolbarProps } from './toolbar';
export type { ConnectionProps } from './connection';
export type { PlanProps } from './plan';
export type { QueueProps } from './queue';
export type { CheckpointProps } from './checkpoint';
export type { ModelSelectorProps } from './model-selector';
export type { OpenInChatProps } from './open-in-chat';

// Re-export utilities for external use
export type { ClassValue } from 'clsx';
export { clsx };
