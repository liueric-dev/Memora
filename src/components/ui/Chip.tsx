'use client';

import React from 'react';

type ChipVariant = 'default' | 'accent' | 'subtle';

interface ChipProps {
  variant?: ChipVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<ChipVariant, string> = {
  default: 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)]',
  accent: 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent)]',
  subtle: 'bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] border border-transparent',
};

export function Chip({
  variant = 'default',
  children,
  className = '',
}: ChipProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[var(--radius-md)] text-[var(--font-size-xs)] font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
