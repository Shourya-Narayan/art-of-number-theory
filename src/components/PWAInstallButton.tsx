import { Download, Share, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
  onAfterAction?: () => void;
}

export function PWAInstallButton({
  compact = false,
  fullWidth = false,
  onAfterAction,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide || typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        id="pwaInstallBtn"
        onClick={async () => {
          await install();
          onAfterAction?.();
        }}
        className={`tool-btn active ${fullWidth ? 'w-full justify-center' : ''}`}
        title="Install as full-screen app on your device"
        aria-label="Install App"
      >
        <Download size={14} />
        <span className={compact ? 'hidden sm:inline' : ''}>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          id="pwaInstallIOSBtn"
          onClick={() => setShowIOSGuide(true)}
          className={`tool-btn border border-[var(--island-border)] ${
            fullWidth ? 'w-full justify-center' : ''
          }`}
          title="Add to Home Screen on iPhone / iPad"
          aria-label="Install on iOS"
        >
          <Share size={14} />
          <span className={compact ? 'hidden sm:inline' : ''}>Add to Home</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Add to Home Screen instructions"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="island w-full max-w-sm p-5 space-y-3 bg-[var(--bg)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-bold text-[var(--ink)] m-0">
                  Add to Home Screen
                </h3>
                <button
                  type="button"
                  className="tool-btn icon-only"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                >
                  <X size={15} />
                </button>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--muted)] m-0">
                1. Tap the <strong className="text-[var(--ink)]">Share</strong> button in your
                browser toolbar.
                <br />
                2. Scroll down and tap{' '}
                <strong className="text-[var(--ink)]">Add to Home Screen</strong> for a full-screen
                study app experience.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="tool-btn active w-full justify-center"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
