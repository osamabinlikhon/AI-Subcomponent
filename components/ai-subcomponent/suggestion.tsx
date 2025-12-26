import React from 'react';
import { cn } from '../index';

// Suggestion Component - Implements RICH paradigm's Intention
// I (Intention): Helps users express their needs through quick suggestions

export interface SuggestionProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  disabled?: boolean;
  variant?: 'default' | 'compact' | 'boxed';
  className?: string;
}

export function Suggestion({
  suggestions,
  onSelect,
  disabled = false,
  variant = 'default',
  className,
}: SuggestionProps) {
  if (!suggestions.length) return null;

  const suggestionClass = cn(
    'flex flex-wrap gap-2',
    className
  );

  const chipClass = cn(
    'px-4 py-2 text-sm rounded-full transition-colors',
    'border border-gray-200 bg-white text-gray-700',
    'hover:border-[#1677ff] hover:text-[#1677ff] hover:bg-blue-50',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-gray-700 disabled:hover:bg-white',
    variant === 'compact' && 'px-3 py-1 text-xs',
    variant === 'boxed' && 'rounded-lg border-gray-300'
  );

  return (
    <div className={suggestionClass}>
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion)}
          disabled={disabled}
          className={chipClass}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}

export default Suggestion;
