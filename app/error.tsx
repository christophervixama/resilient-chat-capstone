'use client';

import React, { useEffect } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalRouteErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    // Log the unexpected runtime layout crash details securely
    console.error('Captured critical application runtime error boundary exception:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-md bg-white border border-slate-200 p-8 rounded-2xl shadow-sm text-center space-y-6 animate-fade-in">
        
        {/* Visual App-Level Crash Shield Badge */}
        <div className="mx-auto w-12 h-12 bg-rose-50 border border-rose-200 rounded-full flex items-center justify-center text-rose-600 shadow-2xs">
          <ShieldAlert className="w-6 h-6" />
        </div>

        {/* Content Callouts */}
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Application Level Route Exception</h2>
          <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
            An unexpected infrastructure framework layout crash was intercepted. The surrounding viewport environment was successfully protected.
          </p>
        </div>

        {/* Technical Digest Log Block */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-[11px] text-slate-500 text-left overflow-x-auto select-all">
          <span className="font-bold text-slate-700 block mb-0.5">Boundary Digest Hash:</span>
          {error.digest || "Local execution: runtime stack traces preserved in console."}
        </div>

        {/* Interactive Whole-View Remount Reset Trigger */}
        <div>
          <button
            onClick={() => reset()}
            className="w-full flex items-center justify-center space-x-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition-all shadow-xs active:scale-[0.99] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset App Context</span>
          </button>
        </div>

      </div>
    </main>
  );
}
