import React from 'react';
import { cn } from './SkeletonLoader';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, noPadding = false }) => {
  return (
    <div className={cn('bg-white rounded-xl border border-surface-200 shadow-sm overflow-hidden', className)}>
      <div className={cn(noPadding ? '' : 'p-6', 'h-full flex flex-col')}>
        {children}
      </div>
    </div>
  );
};
