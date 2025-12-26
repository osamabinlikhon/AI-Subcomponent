import React from 'react';
import { cn } from '../index';

// Task Component - Implements RICH paradigm's Hybrid UI
// H (Hybrid UI): Task completion tracking with visual progress

export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed' | 'error';
  progress?: number;
  description?: string;
  subtasks?: Task[];
  startTime?: Date;
  endTime?: Date;
}

export interface TaskProps {
  task: Task;
  showProgress?: boolean;
  showSubtasks?: boolean;
  variant?: 'default' | 'compact' | 'list';
  className?: string;
}

export function Task({
  task,
  showProgress = true,
  showSubtasks = false,
  variant = 'default',
  className,
}: TaskProps) {
  const statusConfig = {
    pending: { color: 'text-gray-400', bg: 'bg-gray-100', icon: '○' },
    'in-progress': { color: 'text-blue-500', bg: 'bg-blue-100', icon: '◐' },
    completed: { color: 'text-green-500', bg: 'bg-green-100', icon: '✓' },
    error: { color: 'text-red-500', bg: 'bg-red-100', icon: '✕' },
  };

  const status = statusConfig[task.status];

  const formatDuration = (start?: Date, end?: Date) => {
    if (!start) return '';
    const endTime = end || new Date();
    const duration = endTime.getTime() - start.getTime();
    if (duration < 60000) return `${Math.floor(duration / 1000)}s`;
    if (duration < 3600000) return `${Math.floor(duration / 60000)}m ${Math.floor((duration % 60000) / 1000)}s`;
    return `${Math.floor(duration / 3600000)}h ${Math.floor((duration % 3600000) / 60000)}m`;
  };

  if (variant === 'compact') {
    return (
      <div className={cn('flex items-center gap-2 text-sm', className)}>
        <span className={cn(status.color)}>{status.icon}</span>
        <span className={task.status === 'completed' ? 'line-through text-gray-400' : ''}>
          {task.title}
        </span>
        {task.status === 'in-progress' && task.progress !== undefined && (
          <div className="w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${task.progress}%` }}
            />
          </div>
        )}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className={cn('flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg', className)}>
        <span className={cn('text-lg leading-none', status.color)}>{status.icon}</span>
        <div className="flex-1">
          <div className={cn('text-sm', task.status === 'completed' && 'line-through text-gray-400')}>
            {task.title}
          </div>
          {task.description && (
            <div className="text-xs text-gray-500 mt-0.5">{task.description}</div>
          )}
        </div>
        {task.status === 'in-progress' && task.progress !== undefined && showProgress && (
          <div className="text-xs text-gray-400">{task.progress}%</div>
        )}
      </div>
    );
  }

  return (
    <div className={cn('border border-gray-200 rounded-lg overflow-hidden', className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className={cn('text-lg', status.color)}>{status.icon}</span>
          <span className="font-medium text-sm">{task.title}</span>
        </div>
        
        {task.startTime && (
          <span className="text-xs text-gray-400">
            {formatDuration(task.startTime, task.endTime)}
          </span>
        )}
      </div>

      {/* Progress bar */}
      {task.status === 'in-progress' && task.progress !== undefined && showProgress && (
        <div className="px-4 py-2 border-b border-gray-100">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{task.progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1677ff] transition-all duration-300"
              style={{ width: `${task.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Description */}
      {task.description && (
        <div className="px-4 py-2 text-sm text-gray-600">
          {task.description}
        </div>
      )}

      {/* Subtasks */}
      {showSubtasks && task.subtasks && task.subtasks.length > 0 && (
        <div className="px-4 py-2 border-t border-gray-100">
          <div className="text-xs text-gray-500 mb-2">Subtasks</div>
          <div className="space-y-1">
            {task.subtasks.map((subtask) => (
              <Task key={subtask.id} task={subtask} variant="compact" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Task;
