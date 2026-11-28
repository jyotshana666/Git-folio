'use client';

/**
 * Lightweight toast notification system.
 * Uses a Zustand-like atom pattern to avoid extra dependencies.
 * Rendered by <Toaster /> in the layout.
 */

import { useEffect, useState, useCallback } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastAction {
  label: string;
  href: string;
}

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  action?: ToastAction;
}

// ── Singleton store (no React context needed) ────────────────────────────────

type Listener = (toasts: Toast[]) => void;
let _toasts: Toast[] = [];
const _listeners = new Set<Listener>();

function notify() {
  _listeners.forEach((fn) => fn([..._toasts]));
}

let _counter = 0;

export function toast(
  message: string,
  variant: ToastVariant = 'info',
  duration = 3500,
  action?: ToastAction,
) {
  const id = `toast-${++_counter}`;
  _toasts = [..._toasts, { id, message, variant, action }];
  notify();
  setTimeout(() => dismissToast(id), duration);
}

export function dismissToast(id: string) {
  _toasts = _toasts.filter((t) => t.id !== id);
  notify();
}

function useToastStore() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  useEffect(() => {
    const listener: Listener = (t) => setToasts(t);
    _listeners.add(listener);
    return () => { _listeners.delete(listener); };
  }, []);
  return toasts;
}

// ── Toaster component (mount once in layout) ─────────────────────────────────

const icons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />,
  error:   <XCircle     size={16} className="text-[hsl(var(--destructive))] shrink-0" />,
  info:    <Info        size={16} className="text-[hsl(var(--primary))] shrink-0" />,
};

const variantBorder: Record<ToastVariant, string> = {
  success: 'border-emerald-500/30',
  error:   'border-[hsl(var(--destructive)/0.4)]',
  info:    'border-[hsl(var(--primary)/0.3)]',
};

export function Toaster() {
  const toasts = useToastStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 items-end pointer-events-none"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'pointer-events-auto flex items-center gap-3 min-w-[260px] max-w-sm',
            'px-4 py-3 rounded-xl border shadow-xl',
            'bg-[hsl(var(--card))] text-[hsl(var(--foreground))]',
            'animate-in slide-in-from-right-4 fade-in duration-200',
            variantBorder[t.variant]
          )}
        >
          {icons[t.variant]}
          <p className="text-sm flex-1 leading-snug">{t.message}</p>
          {t.action && (
            <a
              href={t.action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-xs font-medium text-[hsl(var(--primary))] hover:underline whitespace-nowrap"
            >
              {t.action.label}
            </a>
          )}
          <button
            onClick={() => dismissToast(t.id)}
            className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors p-0.5 rounded"
          >
            <X size={13} />
          </button>
        </div>
      ))}
    </div>
  );
}
