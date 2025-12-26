import React from 'react';
import { cn } from '../index';

// Context Component - Implements RICH paradigm's Intention
// I (Intention): Display context consumption and awareness

export interface ContextProps {
  tokens?: {
    prompt: number;
    completion: number;
    total: number;
    limit?: number;
  };
  sources?: string[];
  systemPrompt?: string;
  retrievedDocuments?: Array<{
    id: string;
    title: string;
    similarity?: number;
  }>;
  variant?: 'default' | 'compact' | 'expanded';
  showDetails?: boolean;
  className?: string;
}

export function Context({
  tokens,
  sources,
  systemPrompt,
  retrievedDocuments,
  variant = 'default',
  showDetails = false,
  className,
}: ContextProps) {
  const tokenPercentage = tokens?.limit ? (tokens.total / tokens.limit) * 100 : undefined;
  const tokenColor = tokenPercentage
    ? tokenPercentage > 90 ? 'text-red-500' : tokenPercentage > 70 ? 'text-orange-500' : 'text-green-500'
    : undefined;

  if (variant === 'compact') {
    return (
      <div className={cn('flex items-center gap-2 text-sm', className)}>
        {tokens && (
          <span className={cn('font-mono', tokenColor)}>
            {tokens.total.toLocaleString()} tokens
          </span>
        )}
        {sources && sources.length > 0 && (
          <span className="text-gray-500">
            • {sources.length} sources
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={cn('border border-gray-200 rounded-lg p-3', className)}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span className="text-sm font-medium text-gray-700">Context</span>
      </div>

      {/* Token usage */}
      {tokens && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Token Usage</span>
            <span className={tokenColor}>
              {tokens.total.toLocaleString()}
              {tokens.limit && ` / ${tokens.limit.toLocaleString()}`}
            </span>
          </div>
          {tokens.limit && (
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full transition-all duration-300',
                  tokenPercentage && tokenPercentage > 90 ? 'bg-red-500' :
                  tokenPercentage && tokenPercentage > 70 ? 'bg-orange-500' : 'bg-[#1677ff]'
                )}
                style={{ width: `${Math.min(tokenPercentage, 100)}%` }}
              />
            </div>
          )}
          {showDetails && (
            <div className="flex justify-between mt-1 text-xs text-gray-400">
              <span>Prompt: {tokens.prompt.toLocaleString()}</span>
              <span>Completion: {tokens.completion.toLocaleString()}</span>
            </div>
          )}
        </div>
      )}

      {/* Sources */}
      {sources && sources.length > 0 && (
        <div className="mb-3">
          <div className="text-xs text-gray-500 mb-1">Sources</div>
          <div className="flex flex-wrap gap-1">
            {sources.map((source, index) => (
              <span
                key={index}
                className="px-2 py-0.5 text-xs bg-blue-50 text-blue-600 rounded"
              >
                {source}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* System prompt */}
      {systemPrompt && (
        <div className="mb-3">
          <div className="text-xs text-gray-500 mb-1">System Prompt</div>
          <div className="p-2 bg-gray-50 rounded text-xs text-gray-700 line-clamp-2">
            {systemPrompt}
          </div>
        </div>
      )}

      {/* Retrieved documents */}
      {retrievedDocuments && retrievedDocuments.length > 0 && (
        <div>
          <div className="text-xs text-gray-500 mb-1">Retrieved Documents</div>
          <div className="space-y-1">
            {retrievedDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm"
              >
                <span className="truncate">{doc.title}</span>
                {doc.similarity !== undefined && (
                  <span className="text-xs text-gray-400">
                    {(doc.similarity * 100).toFixed(0)}%
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Context;
