'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { Menu } from '@/components/ui/Menu';
import { Toggle } from '@/components/ui/Toggle';
import { Divider } from '@/components/ui/Divider';
import { Skeleton } from '@/components/ui/Skeleton';
import { Modal } from '@/components/ui/Modal';
import { PageShell } from '@/components/layout/PageShell';
import { PageHeader } from '@/components/layout/PageHeader';

export default function DevPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [toggleChecked, setToggleChecked] = useState(false);
  const [inputError, setInputError] = useState('');

  const handleMenuClick = (label: string) => {
    alert(`Clicked: ${label}`);
  };

  return (
    <PageShell>
      <PageHeader
        title="Component Playground"
        subtitle="Testing UI primitives from Chunk 01"
      />

      <div className="space-y-12">
        {/* Buttons */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Buttons</h2>
          <div className="flex flex-wrap gap-4 mb-4">
            <Button variant="primary" size="sm">Primary Sm</Button>
            <Button variant="primary" size="md">Primary Md</Button>
            <Button variant="primary" size="lg">Primary Lg</Button>
          </div>
          <div className="flex flex-wrap gap-4 mb-4">
            <Button variant="secondary" size="sm">Secondary Sm</Button>
            <Button variant="secondary" size="md">Secondary Md</Button>
            <Button variant="secondary" size="lg">Secondary Lg</Button>
          </div>
          <div className="flex flex-wrap gap-4 mb-4">
            <Button variant="ghost" size="sm">Ghost Sm</Button>
            <Button variant="ghost" size="md">Ghost Md</Button>
            <Button variant="ghost" size="lg">Ghost Lg</Button>
          </div>
          <div className="flex flex-wrap gap-4 mb-4">
            <Button variant="destructive" size="sm">Destructive Sm</Button>
            <Button variant="destructive" size="md">Destructive Md</Button>
            <Button variant="destructive" size="lg">Destructive Lg</Button>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button loading size="md">Loading</Button>
            <Button disabled size="md">Disabled</Button>
            <Button onClick={() => setModalOpen(true)} size="md">Open Modal</Button>
          </div>
        </section>

        <Divider />

        {/* Input */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Input</h2>
          <div className="space-y-4 max-w-md">
            <Input label="Normal" placeholder="Enter text..." />
            <Input
              label="With Error"
              placeholder="Error state"
              error="This field has an error"
            />
            <Input
              label="With Helper"
              placeholder="With helper text"
              helperText="This is helper text"
            />
            <Input
              label="Disabled"
              placeholder="Disabled input"
              disabled
            />
          </div>
        </section>

        <Divider />

        {/* Badges */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge variant="new">New</Badge>
            <Badge variant="due">Due</Badge>
            <Badge variant="learning">Learning</Badge>
            <Badge variant="reviewed">Reviewed</Badge>
            <Badge variant="archived">Archived</Badge>
            <Badge variant="default">Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success">Success</Badge>
          </div>
        </section>

        <Divider />

        {/* Chips */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Chips</h2>
          <div className="flex flex-wrap gap-3">
            <Chip variant="default">Default</Chip>
            <Chip variant="accent">Accent</Chip>
            <Chip variant="subtle">Subtle</Chip>
          </div>
        </section>

        <Divider />

        {/* Icon Buttons */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Icon Buttons</h2>
          <div className="flex items-center gap-4">
            <IconButton ariaLabel="Add">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </IconButton>
            <IconButton ariaLabel="Edit" size="sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </IconButton>
            <IconButton ariaLabel="Delete" variant="ghost">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </IconButton>
          </div>
        </section>

        <Divider />

        {/* Menu */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Menu (Dropdown)</h2>
          <div className="flex items-center gap-4">
            <Menu
              trigger={
                <Button variant="secondary">
                  Open Menu
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Button>
              }
              items={[
                { label: 'Item 1', onClick: () => handleMenuClick('Item 1') },
                { label: 'Item 2', onClick: () => handleMenuClick('Item 2') },
                { label: 'Item 3', onClick: () => handleMenuClick('Item 3') },
                { label: 'Delete', onClick: () => handleMenuClick('Delete'), danger: true },
              ]}
            />
          </div>
        </section>

        <Divider />

        {/* Toggle */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Toggle</h2>
          <div className="flex items-center gap-8">
            <Toggle
              checked={toggleChecked}
              onChange={setToggleChecked}
              label="Toggle ON/OFF"
            />
            <Toggle checked={false} onChange={() => {}} label="Off" />
            <Toggle checked={true} onChange={() => {}} label="On" />
            <Toggle checked={false} onChange={() => {}} label="Disabled" disabled />
          </div>
        </section>

        <Divider />

        {/* Divider */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Divider</h2>
          <div className="flex items-center gap-8">
            <div className="w-48">
              <div>Before</div>
              <Divider />
              <div>After</div>
            </div>
          </div>
        </section>

        <Divider />

        {/* Skeleton */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Skeleton</h2>
          <div className="space-y-4 max-w-md">
            <Skeleton variant="text" />
            <Skeleton variant="text" className="w-2/3" />
            <div className="flex items-center gap-4">
              <Skeleton variant="circle" />
              <div className="space-y-2">
                <Skeleton variant="text" className="w-32" />
                <Skeleton variant="text" className="w-24" />
              </div>
            </div>
            <Skeleton variant="square" />
            <Skeleton variant="rounded" />
          </div>
        </section>

        <Divider />

        {/* Modal */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Modal</h2>
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        </section>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Sample Modal"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-[var(--font-size-base)] text-[var(--color-text-secondary)]">
          This is a sample modal with content and footer actions.
        </p>
        <div className="mt-4">
          <Input
            label="Test Input"
            placeholder="Try typing here"
            error={inputError || undefined}
          />
        </div>
      </Modal>
    </PageShell>
  );
}
