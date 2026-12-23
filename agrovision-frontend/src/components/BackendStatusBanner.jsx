import { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw, Server, WifiOff } from 'lucide-react';
import api from '../services/api';

function BackendStatusBanner() {
  // 'checking' | 'waking' | 'ready' | 'error'
  const [status, setStatus] = useState('checking');
  const attemptRef = useRef(0);
  const wakingTimerRef = useRef(null);
  const cancelledRef = useRef(false);

  const wakeBackend = useCallback(async () => {
    if (wakingTimerRef.current) {
      clearTimeout(wakingTimerRef.current);
    }

    setStatus('checking');
    wakingTimerRef.current = setTimeout(() => {
      if (!cancelledRef.current) {
        setStatus((prev) => (prev === 'checking' ? 'waking' : prev));
      }
    }, 3000);

    try {
      await api.get('/health', { timeout: 70000 });
      if (!cancelledRef.current) {
        clearTimeout(wakingTimerRef.current);
        setStatus('ready');
      }
    } catch {
      if (cancelledRef.current) return;
      if (attemptRef.current < 1) {
        attemptRef.current += 1;
        setStatus('waking');
        setTimeout(() => {
          if (!cancelledRef.current) {
            wakeBackend();
          }
        }, 2000);
      } else {
        clearTimeout(wakingTimerRef.current);
        setStatus('error');
      }
    }
  }, []);

  useEffect(() => {
    cancelledRef.current = false;
    wakeBackend();
    return () => {
      cancelledRef.current = true;
      if (wakingTimerRef.current) {
        clearTimeout(wakingTimerRef.current);
      }
    };
  }, [wakeBackend]);

  if (status === 'checking' || status === 'ready') {
    return null;
  }

  const handleRetry = () => {
    attemptRef.current = 0;
    wakeBackend();
  };

  if (status === 'waking') {
    return (
      <div className="bg-amber-50 dark:bg-amber-900/30 border-b border-amber-200 dark:border-amber-700 px-4 py-2 text-center text-sm text-amber-800 dark:text-amber-200 flex items-center justify-center gap-2 print:hidden">
        <Server className="w-4 h-4 animate-pulse shrink-0" />
        <span>Waking up the AgroVision server from sleep… this can take up to 60 seconds on the free tier.</span>
      </div>
    );
  }

  return (
    <div className="bg-red-50 dark:bg-red-900/30 border-b border-red-200 dark:border-red-700 px-4 py-2 text-center text-sm text-red-800 dark:text-red-200 flex items-center justify-center gap-3 flex-wrap print:hidden">
      <span className="flex items-center gap-2">
        <WifiOff className="w-4 h-4 shrink-0" />
        Unable to reach the backend server. It may still be starting up or unavailable.
      </span>
      <button
        type="button"
        onClick={handleRetry}
        className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors"
      >
        <RefreshCw className="w-3 h-3" />
        Retry
      </button>
    </div>
  );
}

export default BackendStatusBanner;
