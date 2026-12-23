import React, { useId } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

interface QuantityProps {
  value: number;
  label: string;
  onChange: (delta: number) => void;
  /** Show a bin instead of a minus at 1, for lists where going to zero removes the item. */
  removable?: boolean;
}

export const Quantity: React.FC<QuantityProps> = ({ value, label, onChange, removable }) => {
  const isLast = value === 1;
  return (
    <div className="inline-flex items-center rounded-full bg-onion-wash" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        className="icon-btn disabled:opacity-40"
        disabled={isLast && !removable}
        onClick={() => onChange(-1)}
        aria-label={isLast && removable ? `Remove ${label}` : 'One less'}
      >
        {isLast && removable ? <Trash2 size={18} /> : <Minus size={18} />}
      </button>
      <span className="min-w-6 text-center font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className="icon-btn" onClick={() => onChange(1)} aria-label="One more">
        <Plus size={18} />
      </button>
    </div>
  );
};

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const Field: React.FC<FieldProps> = ({ label, hint, error, className, ...input }) => {
  const id = useId();
  const noteId = `${id}-note`;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input id={id} className="field" aria-invalid={!!error} aria-describedby={error || hint ? noteId : undefined} {...input} />
      {(error || hint) && (
        <p id={noteId} className={`mt-1.5 text-sm ${error ? 'font-semibold text-pepper' : 'text-onion-soft'}`}>
          {error || hint}
        </p>
      )}
    </div>
  );
};

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange, label, hint }) => (
  <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4">
    <span>
      <span className="block font-semibold">{label}</span>
      {hint && <span className="block text-sm text-onion-soft">{hint}</span>}
    </span>
    <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
    <span
      aria-hidden="true"
      className="relative h-8 w-14 shrink-0 rounded-full bg-onion-soft transition-colors after:absolute after:left-1 after:top-1 after:h-6 after:w-6 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-leaf peer-checked:after:translate-x-6 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-onion"
    />
  </label>
);
