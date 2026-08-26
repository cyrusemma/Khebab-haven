import React, { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const PWAInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as unknown as { standalone: boolean }).standalone === true) {
      setIsStandalone(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  if (isStandalone || isDismissed || !deferredPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 bg-surface-container-high border border-primary-container/40 p-4 rounded-xl shadow-2xl backdrop-blur-lg flex items-center justify-between gap-4 animate-bounce-subtle">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary-container/20 border border-primary-container/30 flex items-center justify-center text-primary-container shrink-0">
          <span className="material-symbols-outlined">install_mobile</span>
        </div>
        <div>
          <h4 className="font-button-text text-sm text-on-surface font-bold">Install The Joint Khebab App</h4>
          <p className="font-body-md text-xs text-on-surface-variant">Order faster & get live grill updates</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setIsDismissed(true)}
          className="p-1.5 text-on-surface-variant hover:text-on-surface text-xs"
        >
          Later
        </button>
        <button
          onClick={handleInstall}
          className="bg-primary-container text-on-primary-container px-3 py-1.5 rounded-lg text-xs font-button-text hover:bg-inverse-primary transition-colors shadow-sm"
        >
          Install
        </button>
      </div>
    </div>
  );
};
