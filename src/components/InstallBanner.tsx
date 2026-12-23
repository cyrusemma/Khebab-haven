import React, { useEffect, useState } from 'react';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

const DISMISSED_KEY = 'the_joint_khebab_install_dismissed';

/** Sits in the page rather than floating, so it never covers the cart or the menu. */
export const InstallBanner: React.FC = () => {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    if (localStorage.getItem(DISMISSED_KEY)) return;
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  if (!prompt) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISSED_KEY, '1');
    setPrompt(null);
  };

  return (
    <aside className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-onion-wash p-5">
      <p className="font-semibold">Keep The Joint on your home screen for next time.</p>
      <div className="flex gap-2">
        <button
          type="button"
          className="btn-primary btn-small"
          onClick={() => {
            prompt.prompt();
            setPrompt(null);
          }}
        >
          Install app
        </button>
        <button type="button" className="btn btn-small hover:bg-onion-line" onClick={dismiss}>
          Not now
        </button>
      </div>
    </aside>
  );
};
