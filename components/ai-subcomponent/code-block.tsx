import React from 'react';
import { cn } from '../index';

// Code Block Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Rich code display with syntax highlighting and copy functionality

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  maxHeight?: number;
  showCopy?: boolean;
  showLanguage?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = 'typescript',
  filename,
  showLineNumbers = true,
  highlightLines = [],
  maxHeight,
  showCopy = true,
  showLanguage = true,
  className,
}: CodeBlockProps) {
  const [isCopied, setIsCopied] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(true);

  const lines = code.split('\n');
  const needsTruncation = maxHeight && lines.length > maxHeight / 24;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const displayLines = needsTruncation && !isExpanded ? lines.slice(0, maxHeight / 24) : lines;

  return (
    <div className={cn('rounded-lg overflow-hidden border border-gray-200', className)}>
      {/* Header */}
      {(filename || showLanguage || showCopy) && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-700">
          <div className="flex items-center gap-3">
            {/* Window controls */}
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            
            {/* Filename */}
            {filename && (
              <span className="text-sm text-gray-300 font-mono">{filename}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Language badge */}
            {showLanguage && (
              <span className="px-2 py-0.5 text-xs bg-gray-700 text-gray-300 rounded">
                {language}
              </span>
            )}

            {/* Copy button */}
            {showCopy && (
              <button
                onClick={handleCopy}
                className="p-1 text-gray-400 hover:text-white transition-colors"
                title="Copy code"
              >
                {isCopied ? (
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Code content */}
      <div className="relative bg-gray-900 overflow-auto" style={{ maxHeight }}>
        <pre className="p-4 text-sm font-mono leading-relaxed">
          <code className="text-gray-100">
            {displayLines.map((line, index) => {
              const lineNumber = index + 1;
              const isHighlighted = highlightLines.includes(lineNumber);
              
              return (
                <div
                  key={index}
                  className={cn(
                    'px-2 -mx-2 rounded',
                    isHighlighted && 'bg-blue-900/30'
                  )}
                >
                  {showLineNumbers && (
                    <span className="inline-block w-8 text-gray-500 select-none text-right pr-4">
                      {lineNumber}
                    </span>
                  )}
                  <span>{line || ' '}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>

      {/* Expand/Collapse */}
      {needsTruncation && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-4 py-2 text-sm text-gray-400 hover:text-white bg-gray-800 transition-colors"
        >
          {isExpanded ? 'Show less' : `Show all ${lines.length} lines`}
        </button>
      )}
    </div>
  );
}

export default CodeBlock;
