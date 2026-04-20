'use client';

import React from 'react';

type IconButtonVariant = 'ghost' | 'subtle';
type IconButtonSize = 'sm' | 'md';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  children: React.ReactNode;
  className?: string;
  ariaLabel: string;
}

const variantClasses: Record<IconButtonVariant, string> = {
  ghost: 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text-primary)]',
  subtle: 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text-primary)]',
};

const sizeClasses: Record<IconButtonSize, string> = {
  sm: 'p-1.5 rounded-[var(--radius-sm)]',
  md: 'p-2 rounded-[var(--radius-md)]',
};

export function IconButton({
  variant = 'ghost',
  size = 'md',
  children,
  className = '',
  ariaLabel,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
}
