import { WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="offlineIndicator"
      role="status"
      aria-live="polite"
      className="fixed left-1/2 -translate-x-1/2 z-[65] flex items-center gap-2 rounded-full bg-[var(--gold)] px-3.5 py-1.5 text-[11.5px] font-bold text-white shadow-lg"
      style={{ top: 'calc(var(--toolbar-bottom) + 4px)' }}
    >
      <WifiOff size={13} />
      <span>Offline Mode: studying cached proofs</span>
    </div>
  );
}
