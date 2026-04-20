'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface MenuItem {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}

interface MenuProps {
  trigger: React.ReactNode;
  items: MenuItem[];
  align?: 'left' | 'right';
  className?: string;
}

export function Menu({ trigger, items, align = 'right', className = '' }: MenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeMenu]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    },
    [closeMenu]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleKeyDown]);

  const positionClass = align === 'right' ? 'right-0' : 'left-0';

  return (
    <div className="relative inline-block" ref={triggerRef}>
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>

      {isOpen && (
        <div
          ref={menuRef}
          className={`
            absolute z-50 mt-2 min-w-[160px]
            bg-[var(--color-surface)] border border-[var(--color-border)]
            rounded-[var(--radius-md)] shadow-[var(--shadow-lg)]
            ${positionClass}
            ${className}
          `}
          role="menu"
        >
          <div className="py-1" role="menuitem">
            {items.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  item.onClick();
                  closeMenu();
                }}
                disabled={item.disabled}
                className={`
                  w-full text-left px-4 py-2 text-sm
                  transition-colors
                  ${item.danger
                    ? 'text-[var(--color-destructive)] hover:bg-[var(--color-destructive-subtle)]'
                    : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]'
                  }
                  ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
                role="menuitem"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
