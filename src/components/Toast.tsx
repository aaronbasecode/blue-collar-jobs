'use client';

import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useJobs } from '@/lib/store';

export function Toast() {
  const { toast, clearToast } = useJobs();

  if (!toast) return null;

  const styles =
    toast.type === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
      : toast.type === 'error'
        ? 'border-rose-200 bg-rose-50 text-rose-900'
        : 'border-slate-200 bg-white text-slate-900';

  const Icon =
    toast.type === 'success'
      ? CheckCircle2
      : toast.type === 'error'
        ? AlertCircle
        : Info;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-fade-in">
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${styles}`}
        role="status"
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{toast.text}</span>
        <button
          type="button"
          onClick={clearToast}
          className="rounded-lg p-1 opacity-70 hover:opacity-100 cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
