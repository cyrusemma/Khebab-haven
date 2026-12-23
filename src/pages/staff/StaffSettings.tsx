import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { sounds } from '../../utils/audio';
import { Field, Switch } from '../../components/Controls';

export const StaffSettings: React.FC = () => {
  const { settings, updateSettings, addToast } = useStore();
  const [draft, setDraft] = useState(settings);
  const set = (changes: Partial<typeof draft>) => setDraft((prev) => ({ ...prev, ...changes }));
  const isChanged = JSON.stringify(draft) !== JSON.stringify(settings);

  return (
    <form
      className="flex max-w-xl flex-col gap-10"
      onSubmit={(event) => {
        event.preventDefault();
        updateSettings(draft);
        addToast('Settings saved');
      }}
    >
      <h1 className="-mb-4 text-3xl font-extrabold">Settings</h1>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Taking orders</h2>
        <Switch
          label="Accept orders"
          hint={draft.isOpen ? 'Customers can order during opening hours.' : 'Paused. Customers can look but not order.'}
          checked={draft.isOpen}
          onChange={(isOpen) => set({ isOpen })}
        />
        {!draft.isOpen && (
          <Field label="Message to customers" required maxLength={140} value={draft.closureMessage} onChange={(e) => set({ closureMessage: e.target.value })} />
        )}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Opens" type="time" required value={draft.openingTime} onChange={(e) => set({ openingTime: e.target.value })} />
          <Field label="Closes" type="time" required value={draft.closingTime} onChange={(e) => set({ closingTime: e.target.value })} />
        </div>
        <Field
          label="Delivery fee in cedis"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.5"
          required
          value={draft.deliveryFee}
          onChange={(e) => set({ deliveryFee: Number(e.target.value) })}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Where you are</h2>
        <Field label="Address customers see" required value={draft.branchAddress} onChange={(e) => set({ branchAddress: e.target.value })} />
        <Field label="Google Maps link" type="url" value={draft.googleMapsUrl ?? ''} onChange={(e) => set({ googleMapsUrl: e.target.value })} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Sounds</h2>
        <Switch
          label="Play sounds"
          hint="A chime for new orders and when an order is ready."
          checked={draft.isSoundEnabled}
          onChange={(isSoundEnabled) => set({ isSoundEnabled })}
        />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-secondary btn-small" disabled={!settings.isSoundEnabled} onClick={() => sounds.playOrderChime()}>
            Play new order sound
          </button>
          <button type="button" className="btn-secondary btn-small" disabled={!settings.isSoundEnabled} onClick={() => sounds.playReadyFanfare()}>
            Play ready sound
          </button>
        </div>
      </section>

      <button type="submit" className="btn-primary self-start" disabled={!isChanged}>
        {isChanged ? 'Save settings' : 'All changes saved'}
      </button>
    </form>
  );
};
