'use client';

import React from 'react';

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <main
      className={`
        mx-auto px-4 py-8
        ${className}
      `}
      style={{ maxWidth: 'var(--content-max-width)' }}
    >
      {children}
    </main>
  );
}
