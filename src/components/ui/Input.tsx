'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[var(--font-size-sm)] font-medium text-[var(--color-text-primary)] mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          w-full px-3 py-2
          bg-[var(--color-surface)] border border-[var(--color-border)]
          rounded-[var(--radius-md)]
          text-[var(--font-size-base)] text-[var(--color-text-primary)]
          placeholder-[var(--color-text-tertiary)]
          focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent-subtle)] focus:outline-none
          transition-colors
          ${error ? 'border-[var(--color-destructive)] focus:border-[var(--color-destructive)]' : ''}
          ${className}
        `}
        id={inputId}
        {...props}
      />
      {error && (
        <p className="mt-1 text-[var(--font-size-xs)] text-[var(--color-destructive)]">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p className="mt-1 text-[var(--font-size-xs)] text-[var(--color-text-secondary)]">
          {helperText}
        </p>
      )}
    </div>
  );
}
