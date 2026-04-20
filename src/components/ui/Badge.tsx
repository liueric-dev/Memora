'use client';

import React from 'react';

type BadgeVariant =
  | 'new'
  | 'due'
  | 'learning'
  | 'reviewed'
  | 'archived'
  | 'default'
  | 'accent'
  | 'success';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  new: 'bg-[var(--color-status-new)] text-white',
  due: 'bg-[var(--color-status-due)] text-white',
  learning: 'bg-[var(--color-status-learning)] text-white',
  reviewed: 'bg-[var(--color-status-reviewed)] text-white',
  archived: 'bg-[var(--color-status-archived)] text-white',
  default: 'bg-[var(--color-surface-alt)] text-[var(--color-text-primary)]',
  accent: 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)]',
  success: 'bg-[var(--color-success-subtle)] text-[var(--color-success)]',
};

export function Badge({
  variant = 'default',
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
