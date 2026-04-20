'use client';

import React from 'react';
import { Button } from '../ui/Button';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  breadcrumb?: string;
  onBreadcrumbClick?: () => void;
}

export function PageHeader({
  title,
  subtitle,
  action,
  breadcrumb,
  onBreadcrumbClick,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      {breadcrumb && (
        <button
          onClick={onBreadcrumbClick}
          className="text-[var(--font-size-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] flex items-center gap-1 mb-3"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          {breadcrumb}
        </button>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[var(--font-size-2xl)] font-bold text-[var(--color-text-primary)]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-[var(--font-size-sm)] text-[var(--color-text-secondary)]">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  );
}
