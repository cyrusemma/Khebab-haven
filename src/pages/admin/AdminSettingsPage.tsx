import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { sounds } from '../../utils/audio';

export const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings } = useStore();

  const [isOpen, setIsOpen] = useState(settings.isOpen);
  const [openingTime, setOpeningTime] = useState(settings.openingTime);
  const [closingTime, setClosingTime] = useState(settings.closingTime);
  const [closureMessage, setClosureMessage] = useState(settings.closureMessage);
  const [deliveryFee, setDeliveryFee] = useState(settings.deliveryFee);
  const [branchName, setBranchName] = useState(settings.branchName);
  const [branchAddress, setBranchAddress] = useState(settings.branchAddress);
  const [googleMapsUrl, setGoogleMapsUrl] = useState(settings.googleMapsUrl || 'https://maps.app.goo.gl/uYhgve5txNbswnwCA');
  const [isSoundEnabled, setIsSoundEnabled] = useState(settings.isSoundEnabled);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      isOpen,
      openingTime,
      closingTime,
      closureMessage,
      deliveryFee: Number(deliveryFee),
      branchName,
      branchAddress,
      googleMapsUrl,
      isSoundEnabled
    });
  };

  return (
    <div className="flex-1 min-h-screen px-container-margin-mb md:px-container-margin-dt py-6 md:py-8 pt-20 md:pt-8 bg-background flex flex-col gap-6 max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="border-b border-outline-variant/30 pb-4">
        <h1 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-on-surface font-extrabold">
          Store & Kitchen Settings
        </h1>
        <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
          Configure business operating hours, store open/closed states, audio alerts, and delivery fees.
        </p>
      </div>

      <form onSubmit={handleSave} className="flex flex-col gap-6">
        {/* 1. Store Open / Closed Status */}
        <section className="bg-[#121212] border border-outline-variant rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-headline-md text-base font-bold text-on-surface">Store Ordering Status</h3>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                {isOpen ? 'The grill is active. Customers can place orders.' : 'Store is paused. Customers can browse only.'}
              </p>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isOpen}
                onChange={(e) => setIsOpen(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-container" />
            </label>
          </div>

          {!isOpen && (
            <div className="mt-4 pt-4 border-t border-outline-variant/30">
              <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                Custom Closure Notice to Customers
              </label>
              <input
                type="text"
                value={closureMessage}
                onChange={(e) => setClosureMessage(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-xs text-on-surface focus:border-primary-container focus:outline-none"
              />
            </div>
          )}
        </section>

        {/* 2. Operating Hours & Delivery Fee */}
        <section className="bg-[#121212] border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <h3 className="font-headline-md text-base font-bold text-on-surface">Operating Hours & Pricing</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                Daily Opening Time
              </label>
              <input
                type="time"
                value={openingTime}
                onChange={(e) => setOpeningTime(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                Daily Closing Time
              </label>
              <input
                type="time"
                value={closingTime}
                onChange={(e) => setClosingTime(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
              Standard Delivery Fee (GH₵)
            </label>
            <input
              type="number"
              min="0"
              value={deliveryFee}
              onChange={(e) => setDeliveryFee(Number(e.target.value))}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
            />
          </div>
        </section>

        {/* 3. Branch Info */}
        <section className="bg-[#121212] border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <h3 className="font-headline-md text-base font-bold text-on-surface">Branch Information</h3>

          <div>
            <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
              Branch Name
            </label>
            <input
              type="text"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
              Branch Physical Address (KNUST, Kumasi)
            </label>
            <input
              type="text"
              value={branchAddress}
              onChange={(e) => setBranchAddress(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
              Google Maps Share Link
            </label>
            <input
              type="url"
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              placeholder="https://maps.app.goo.gl/..."
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
            />
          </div>
        </section>

        {/* 4. Audio Effects & Sound Alerts */}
        <section className="bg-[#121212] border border-outline-variant rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-headline-md text-base font-bold text-on-surface">Sound Alerts & Synthesizer</h3>
              <p className="font-body-md text-xs text-on-surface-variant">
                Synthesizes grill sizzle and bell chimes when orders arrive or ready.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isSoundEnabled}
                onChange={(e) => setIsSoundEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={() => sounds.playSizzle()}
              className="px-3.5 py-1.5 rounded-lg bg-surface-container border border-outline-variant text-xs text-primary font-button-text hover:bg-surface-variant"
            >
              Test Charcoal Sizzle ♨️
            </button>
            <button
              type="button"
              onClick={() => sounds.playOrderChime()}
              className="px-3.5 py-1.5 rounded-lg bg-surface-container border border-outline-variant text-xs text-primary font-button-text hover:bg-surface-variant"
            >
              Test Order Chime 🔔
            </button>
            <button
              type="button"
              onClick={() => sounds.playReadyFanfare()}
              className="px-3.5 py-1.5 rounded-lg bg-surface-container border border-outline-variant text-xs text-secondary font-button-text hover:bg-surface-variant"
            >
              Test Ready Fanfare 🎉
            </button>
          </div>
        </section>

        {/* Save CTA */}
        <div className="flex justify-end gap-3 pb-8">
          <button
            type="submit"
            className="bg-primary-container text-on-primary-container px-8 py-3.5 rounded-xl font-button-text text-sm font-bold hover:bg-inverse-primary transition-colors shadow-lg"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
