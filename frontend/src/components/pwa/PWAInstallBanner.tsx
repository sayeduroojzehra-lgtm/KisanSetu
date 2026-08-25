import { useEffect, useState } from 'react';
import { Download, Sparkles, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export default function PWAInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    // Check if dismissed previously in session or recent storage
    const dismissedAt = localStorage.getItem('kisansetu_pwa_dismissed');
    if (dismissedAt) {
      const daysSinceDismissed = (Date.now() - parseInt(dismissedAt, 10)) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 3) {
        setIsDismissed(true);
      }
    }

    // Check standalone mode
    const checkStandalone = () => {
      const isStandaloneMode =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsInstalled(isStandaloneMode);
    };

    checkStandalone();

    // Listen for beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    // Listen for appinstalled
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    // Network status listeners
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('kisansetu_pwa_dismissed', Date.now().toString());
  };

  return (
    <>
      {/* Offline Toast Indicator */}
      {isOffline && (
        <aside
          aria-label="Offline Mode"
          className="fixed bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-full border border-amber-300 bg-amber-50/95 px-4 py-2 text-xs font-medium text-amber-900 shadow-md backdrop-blur"
        >
          <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
          <WifiOff size={14} className="text-amber-700" />
          <span>Offline mode · Cached mandi prices and data remain available</span>
        </aside>
      )}

      {/* PWA Install Banner */}
      {!isInstalled && !isDismissed && deferredPrompt && (
        <aside
          aria-label="Install KisanSetu App"
          className="fixed bottom-4 right-4 z-50 max-w-sm rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-lift backdrop-blur duration-300 animate-in fade-in slide-in-from-bottom-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
                <img
                  src="/pwa-192x192.png"
                  alt="KisanSetu"
                  className="h-11 w-11 rounded-xl object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-display text-sm font-semibold text-stone-900">
                    Install KisanSetu
                  </h4>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-100 px-1.5 py-0.2 text-[10px] font-semibold text-brand-800">
                    <Sparkles size={10} /> App
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-stone-600">
                  Instant access to mandis, weather & schemes directly from your home screen.
                </p>
              </div>
            </div>

            <button
              onClick={handleDismiss}
              aria-label="Dismiss banner"
              className="shrink-0 rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-end gap-2 pt-2">
            <button
              onClick={handleDismiss}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-100"
            >
              Not now
            </button>
            <button
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-800"
            >
              <Download size={13} />
              Install App
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
