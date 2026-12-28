'use client';

import * as React from 'react';
import { cn } from '../utils';

const TELEMETRY_MESSAGES = [
  'Loading, please wait...',
  'Preparing your workspace...',
  'Almost ready, kindly wait...',
];

export function AIProcessingLoader() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [telemetryIndex, setTelemetryIndex] = React.useState(0);
  const [isFinishing, setIsFinishing] = React.useState(false);

  // Use refs to avoid closure stale state in async fetch handlers
  const activeFetchesRef = React.useRef(0);
  const progressIntervalRef = React.useRef<any>(null);
  const lastSubmitTimeRef = React.useRef(0);

  // Rotate telemetry text
  React.useEffect(() => {
    if (!isOpen || isFinishing) return;
    const interval = setInterval(() => {
      setTelemetryIndex((prev) => (prev + 1) % TELEMETRY_MESSAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isOpen, isFinishing]);

  // Start progress simulation
  const startLoading = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    
    setIsFinishing(false);
    setIsOpen(true);
    setProgress(0);
    setTelemetryIndex(0);

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev < 35) {
          return prev + (Math.random() * 3 + 1); // Fast 0-35%
        } else if (prev < 75) {
          return prev + (Math.random() * 1.5 + 0.5); // Medium 35-75%
        } else if (prev < 96) {
          return prev + (Math.random() * 0.3 + 0.1); // Slow 75-96%
        } else if (prev < 98.8) {
          return prev + 0.02; // Asymptotic 96-98.8%
        }
        return prev;
      });
    }, 40);
  };

  // Complete progress and fade out
  const stopLoading = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }

    setIsFinishing(true);

    // Fast-forward to 100%
    const finishInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(finishInterval);
          
          // Hold at 100% for a moment, then close
          setTimeout(() => {
            setIsOpen(false);
            // Small delay to allow fade animation before resetting progress
            setTimeout(() => {
              setProgress(0);
              setIsFinishing(false);
            }, 500);
          }, 600);
          
          return 100;
        }
        const remaining = 100 - prev;
        return prev + Math.max(remaining * 0.3, 1.5);
      });
    }, 20);
  };

  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    // Listen for form submit events to mark the submit time
    const handleSubmitEvent = () => {
      lastSubmitTimeRef.current = Date.now();
    };

    window.addEventListener('submit', handleSubmitEvent, { capture: true });

    // Intercept window.fetch
    const originalFetch = window.fetch;
    window.fetch = async function (input, init) {
      // Resolve request URL
      let url = '';
      if (typeof input === 'string') {
        url = input;
      } else if (input instanceof URL) {
        url = input.toString();
      } else if (input && typeof input === 'object' && 'url' in input) {
        url = (input as any).url;
      }

      // Resolve request method
      let method = 'GET';
      if (init && init.method) {
        method = init.method.toUpperCase();
      } else if (input && typeof input === 'object' && 'method' in input) {
        method = (input as any).method || 'GET';
        method = method.toUpperCase();
      }

      // Check if this matches our API endpoints of forms
      const isApi =
        url.includes('/api/leads') ||
        url.includes('/api/certificates') ||
        url.includes('/api/auth/login') ||
        url.includes('/api/products') ||
        url.includes('/api/enterprise-services') ||
        url.includes('/api/users');

      // Check if it is a write operation or a GET operation near a form submit event
      const isFormSubmit =
        isApi &&
        (method === 'POST' ||
          method === 'PUT' ||
          method === 'DELETE' ||
          (method === 'GET' && Date.now() - lastSubmitTimeRef.current < 500));

      if (isFormSubmit) {
        activeFetchesRef.current += 1;
        if (activeFetchesRef.current === 1) {
          startLoading();
        }
      }

      try {
        const response = await originalFetch.apply(this, [input, init]);
        return response;
      } finally {
        if (isFormSubmit) {
          activeFetchesRef.current = Math.max(0, activeFetchesRef.current - 1);
          if (activeFetchesRef.current === 0) {
            stopLoading();
          }
        }
      }
    };

    return () => {
      window.removeEventListener('submit', handleSubmitEvent, { capture: true });
      window.fetch = originalFetch;
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-opacity duration-300',
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes ag-logo-grow {
          0%, 100% { transform: scale(0.94); }
          50% { transform: scale(1.1); }
        }
        @keyframes ag-ring-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .ag-logo-grow {
          animation: ag-logo-grow 1.8s ease-in-out infinite;
        }
        .ag-ring-spin {
          animation: ag-ring-spin 1.4s linear infinite;
        }
      `}} />

      <div className="w-[320px] sm:w-[360px] px-4 flex flex-col items-center justify-center">
        {/* Centered Algoguido Logo with rotating mixed-color ring and growing logo */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="relative h-14 w-14 flex items-center justify-center">
            <div
              className={cn(
                'absolute inset-0 rounded-full',
                !isFinishing && 'ag-ring-spin'
              )}
              style={{
                background: 'conic-gradient(from 0deg, #0052cc, #7c3aed, #10b981, transparent 72%)',
                WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px))',
                mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px))',
              }}
            />
            <img
              src="/logo.png"
              alt="Algoguido Logo"
              className={cn(
                'h-9 w-9 object-contain relative z-10',
                !isFinishing && 'ag-logo-grow'
              )}
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-extrabold text-lg text-slate-900 dark:text-white tracking-tight leading-tight">
              Algoguido
            </span>
            <span className="text-[8px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none mt-0.5">
              Technologies Pvt. Ltd.
            </span>
          </div>
        </div>

        {/* Green Loading Bar */}
        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-400 rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Dynamic Status Label */}
        <div className="h-6 flex items-center justify-center gap-2">
          <span
            className={cn(
              'w-2 h-2 rounded-full bg-emerald-500',
              isFinishing ? 'bg-emerald-400' : 'animate-pulse'
            )}
          />
          <span className="text-xs font-semibold tracking-wide text-slate-700 dark:text-emerald-300">
            {isFinishing ? 'Ready!' : TELEMETRY_MESSAGES[telemetryIndex]}
          </span>
        </div>
      </div>
    </div>
  );
}
