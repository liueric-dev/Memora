'use client';

import React from 'react';

interface DividerProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({
  className = '',
  orientation = 'horizontal',
}: DividerProps) {
  if (orientation === 'horizontal') {
    return (
      <hr
        className={`border-0 border-t border-[var(--color-border)] ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex flex-col justify-center ${className}`}
      role="separator"
    >
      <hr className="h-px w-px border-0 border-l border-[var(--color-border)]" />
    </div>
  );
}
