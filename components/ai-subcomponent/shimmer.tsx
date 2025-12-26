import React from 'react';
import { cn } from '../index';

// Shimmer Component - Implements RICH paradigm's Confirmation
// C (Confirmation): Text shimmer animation effects for loading states

export interface ShimmerProps {
  lines?: number;
  width?: number | string;
  height?: number | string;
  variant?: 'text' | 'circle' | 'rect' | 'avatar';
  className?: string;
}

export function Shimmer({
  lines = 1,
  width,
  height,
  variant = 'rect',
  className,
}: ShimmerProps) {
  const shimmerAnimation = `
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
  `;

  // Inject animation style
  React.useEffect(() => {
    const styleId = 'shimmer-animation';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = shimmerAnimation;
      document.head.appendChild(style);
    }
  }, []);

  const variantStyles = {
    text: 'h-4 rounded',
    circle: 'rounded-full',
    rect: 'rounded',
    avatar: 'rounded-full',
  };

  const baseStyle = {
    width: width || (variant === 'text' ? '100%' : '2rem'),
    height: height || (variant === 'text' ? '1rem' : '2rem'),
  };

  if (variant === 'text') {
    return (
      <div className={cn('space-y-2', className)}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={cn(
              'bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] rounded',
              index === lines - 1 && lines > 1 ? 'w-3/4' : '',
              variantStyles[variant]
            )}
            style={{
              ...baseStyle,
              animation: 'shimmer 1.5s infinite',
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]',
        variantStyles[variant],
        className
      )}
      style={{
        ...baseStyle,
        animation: 'shimmer 1.5s infinite',
      }}
    />
  );
}

// Pre-built shimmer components for common use cases
export function ShimmerText({ lines = 3, className }: { lines?: number; className?: string }) {
  return <Shimmer lines={lines} variant="text" className={className} />;
}

export function ShimmerAvatar({ size = 40, className }: { size?: number; className?: string }) {
  return <Shimmer variant="avatar" width={size} height={size} className={className} />;
}

export function ShimmerCard({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-3 p-4 border border-gray-200 rounded-lg', className)}>
      <div className="flex items-center gap-3">
        <ShimmerAvatar size={40} />
        <div className="space-y-1 flex-1">
          <Shimmer variant="text" width="40%" />
          <Shimmer variant="text" width="60%" height="0.75rem" />
        </div>
      </div>
      <ShimmerText lines={3} />
    </div>
  );
}

export default Shimmer;
