import React from 'react';
import { cn } from '../index';

// Controls Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Flow controls for canvas (zoom, fit view, etc.)

export interface ControlsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onFitView?: () => void;
  onReset?: () => void;
  zoomLevel?: number;
  showZoomLevel?: boolean;
  className?: string;
}

export function Controls({
  onZoomIn,
  onZoomOut,
  onFitView,
  onReset,
  zoomLevel = 100,
  showZoomLevel = true,
  className,
}: ControlsProps) {
  return (
    <div className={cn(
      'flex flex-col gap-1 p-2 bg-white border border-gray-200 rounded-lg shadow-sm',
      className
    )}>
      {/* Zoom in */}
      <button
        onClick={onZoomIn}
        className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
        title="Zoom in"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
      </button>

      {/* Zoom out */}
      <button
        onClick={onZoomOut}
        className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
        title="Zoom out"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
        </svg>
      </button>

      {/* Divider */}
      <div className="h-px bg-gray-200 my-1" />

      {/* Fit view */}
      {onFitView && (
        <button
          onClick={onFitView}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
          title="Fit to view"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </button>
      )}

      {/* Reset */}
      {onReset && (
        <button
          onClick={onReset}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
          title="Reset view"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      )}

      {/* Zoom level display */}
      {showZoomLevel && (
        <>
          <div className="h-px bg-gray-200 my-1" />
          <div className="text-xs text-center text-gray-500 font-mono">
            {zoomLevel}%
          </div>
        </>
      )}
    </div>
  );
}

export default Controls;
