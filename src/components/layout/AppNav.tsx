'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Menu } from '../ui/Menu';

interface AppNavProps {
  user?: {
    id: string;
    email: string;
    display_name?: string;
  };
  onSignOut: () => void;
  currentPath?: string;
}

export function AppNav({ user, onSignOut, currentPath = '' }: AppNavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getInitials = () => {
    if (user?.display_name) {
      const names = user.display_name.split(' ');
      return names.length > 1
        ? `${names[0][0]}${names[names.length - 1][0]}`
        : user.display_name[0]?.toUpperCase();
    }
    return user?.email[0]?.toUpperCase() ?? 'M';
  };

  const menuItems = [
    {
      label: 'Settings',
      onClick: () => {
        window.location.href = '/settings';
      },
    },
    {
      label: 'Sign out',
      onClick: onSignOut,
    },
  ];

  return (
    <nav className="h-[var(--nav-height)] bg-[var(--color-surface)] border-b border-[var(--color-border)]">
      <div className="max-w-[var(--content-max-width)] mx-auto px-4 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 text-[var(--color-text-primary)]"
          >
            <div className="w-8 h-8 bg-[var(--color-accent)] rounded-[var(--radius-md)] flex items-center justify-center">
              <span className="text-white text-[var(--font-size-sm)] font-bold">
                M
              </span>
            </div>
            <span className="text-[var(--font-size-md)] font-semibold hidden sm:block">
              Memora
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="flex items-center gap-4">
            {user && (
              <div className="relative">
                <Menu
                  trigger={
                    <div className="w-8 h-8 bg-[var(--color-surface-alt)] rounded-full flex items-center justify-center cursor-pointer hover:bg-[var(--color-border)] transition-colors">
                      <span className="text-[var(--font-size-sm)] font-medium text-[var(--color-text-primary)]">
                        {getInitials()}
                      </span>
                    </div>
                  }
                  items={menuItems}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
