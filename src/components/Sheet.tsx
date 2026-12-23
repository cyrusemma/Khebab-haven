import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** "side" is a drawer from the right. "center" rises from the bottom on phones and sits centred on desktop. */
  placement?: 'side' | 'center';
  footer?: React.ReactNode;
  children: React.ReactNode;
}

const PANEL = {
  side: 'ml-auto h-dvh w-full max-w-md [--from-x:48px] [--from-y:0]',
  center:
    'mt-auto max-h-[92dvh] w-full rounded-t-3xl md:m-auto md:max-h-[86dvh] md:max-w-xl md:rounded-3xl'
};

/** Built on <dialog>, so the browser handles the focus trap, Escape and the inert page behind. */
export const Sheet: React.FC<SheetProps> = ({ open, onClose, title, placement = 'center', footer, children }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="fixed inset-0 h-dvh w-screen open:flex"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={`sheet-panel flex flex-col overflow-hidden bg-white ${PANEL[placement]}`}>
        <header className="flex items-center justify-between gap-4 py-3 pl-5 pr-3">
          <h2 className="text-xl font-extrabold leading-tight">{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={22} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6">{children}</div>
        {footer && (
          <footer className="border-t border-onion-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">{footer}</footer>
        )}
      </div>
    </dialog>
  );
};
