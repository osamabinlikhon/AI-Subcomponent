import React from 'react';
import { cn } from '../index';

// Model Selector Component - Implements RICH paradigm's Intention
// I (Intention): AI model selection with awareness of capabilities

export interface Model {
  id: string;
  name: string;
  provider: string;
  description?: string;
  capabilities?: string[];
  contextWindow?: number;
  maxOutputTokens?: number;
  pricing?: {
    input: number;
    output: number;
  };
}

export interface ModelSelectorProps {
  models: Model[];
  selectedModelId?: string;
  onModelChange?: (modelId: string) => void;
  variant?: 'default' | 'dropdown' | 'cards';
  showCapabilities?: boolean;
  showPricing?: boolean;
  className?: string;
}

export function ModelSelector({
  models,
  selectedModelId,
  onModelChange,
  variant = 'dropdown',
  showCapabilities = true,
  showPricing = false,
  className,
}: ModelSelectorProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectedModel = models.find((m) => m.id === selectedModelId) || models[0];

  if (variant === 'cards') {
    return (
      <div className={cn('grid gap-3', className)}>
        {models.map((model) => (
          <div
            key={model.id}
            className={cn(
              'p-4 border rounded-lg transition-all cursor-pointer',
              selectedModelId === model.id
                ? 'border-[#1677ff] bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            )}
            onClick={() => onModelChange?.(model.id)}
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium text-gray-900">{model.name}</h4>
                <p className="text-xs text-gray-500">{model.provider}</p>
              </div>
              {selectedModelId === model.id && (
                <span className="px-2 py-0.5 text-xs bg-[#1677ff] text-white rounded-full">
                  Selected
                </span>
              )}
            </div>

            {model.description && (
              <p className="text-sm text-gray-600 mt-2">{model.description}</p>
            )}

            {showCapabilities && model.capabilities && (
              <div className="flex flex-wrap gap-1 mt-2">
                {model.capabilities.slice(0, 3).map((cap) => (
                  <span
                    key={cap}
                    className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded"
                  >
                    {cap}
                  </span>
                ))}
                {model.capabilities.length > 3 && (
                  <span className="px-2 py-0.5 text-xs text-gray-400">
                    +{model.capabilities.length - 3} more
                  </span>
                )}
              </div>
            )}

            {showPricing && model.pricing && (
              <div className="flex gap-3 mt-2 text-xs text-gray-500">
                <span>Input: ${model.pricing.input}/1M tokens</span>
                <span>Output: ${model.pricing.output}/1M tokens</span>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'dropdown') {
    return (
      <div className={cn('relative', className)}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg',
            'bg-white hover:bg-gray-50 transition-colors',
            'min-w-[200px]'
          )}
        >
          <div className="flex-1 text-left">
            <div className="text-sm font-medium text-gray-900">{selectedModel.name}</div>
            <div className="text-xs text-gray-500">{selectedModel.provider}</div>
          </div>
          <svg
            className={cn('w-4 h-4 text-gray-400 transition-transform', isOpen && 'rotate-180')}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown options */}
        {isOpen && (
          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
            {models.map((model) => (
              <button
                key={model.id}
                className={cn(
                  'w-full px-3 py-2 text-left hover:bg-gray-50 transition-colors',
                  selectedModelId === model.id && 'bg-blue-50'
                )}
                onClick={() => {
                  onModelChange?.(model.id);
                  setIsOpen(false);
                }}
              >
                <div className="text-sm font-medium text-gray-900">{model.name}</div>
                <div className="text-xs text-gray-500">{model.provider}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Default variant - pill selector
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {models.map((model) => (
        <button
          key={model.id}
          onClick={() => onModelChange?.(model.id)}
          className={cn(
            'px-3 py-1.5 text-sm rounded-full border transition-colors',
            selectedModelId === model.id
              ? 'bg-[#1677ff] text-white border-[#1677ff]'
              : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
          )}
        >
          {model.name}
        </button>
      ))}
    </div>
  );
}

export default ModelSelector;
