'use client';

import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  variant?: 'text' | 'circle' | 'square' | 'rounded';
}

export function Skeleton({
  className = '',
  width,
  height,
  variant = 'text',
}: SkeletonProps) {
  const baseClasses =
    'animate-pulse bg-[var(--color-surface-alt)] rounded-[var(--radius-md)]';

  const variantClasses = {
    text: 'h-4',
    circle: 'rounded-full h-8 w-8',
    square: 'rounded-[var(--radius-md)] h-24 w-full',
    rounded: 'rounded-[var(--radius-lg)] h-16 w-full',
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
