'use client';

import { cn } from '@/lib/utils';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  label?: string;
  className?: string;
}

export function Checkbox({ checked, onChange, id, label, className }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn('flex items-center gap-2.5 cursor-pointer select-none group', className)}
    >
      <div
        className={cn(
          'w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors',
          checked
            ? 'bg-[hsl(var(--primary))] border-[hsl(var(--primary))]'
            : 'border-[hsl(var(--muted-foreground)/0.4)] group-hover:border-[hsl(var(--primary)/0.6)]'
        )}
        onClick={() => onChange(!checked)}
        role="checkbox"
        aria-checked={checked}
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') onChange(!checked); }}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="text-white">
            <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {label && (
        <span className="text-sm text-[hsl(var(--foreground))]">{label}</span>
      )}
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
        aria-hidden="true"
      />
    </label>
  );
}
