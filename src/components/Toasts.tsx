import React from 'react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toasts: React.FC = () => {
  const { toasts, removeToast } = useStore();
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 top-20 z-40 flex flex-col items-center gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-onion py-1 pl-4 pr-1 text-white shadow-lg">
          {toast.type === 'warning' ? (
            <CircleAlert size={20} className="shrink-0 text-kiosk" />
          ) : (
            <CircleCheck size={20} className="shrink-0 text-kiosk" />
          )}
          <p className="flex-1 py-2 font-semibold leading-snug">{toast.message}</p>
          <button type="button" className="icon-btn hover:bg-white/15 focus-visible:outline-white" onClick={() => removeToast(toast.id)} aria-label="Dismiss">
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};
