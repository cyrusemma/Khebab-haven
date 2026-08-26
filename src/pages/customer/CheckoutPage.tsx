import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderType, PaymentMethod } from '../../types';
import { formatPrice } from '../../utils/formatters';
import confetti from 'canvas-confetti';
import { LocationMapCard } from '../../components/common/LocationMapCard';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, settings, user, placeOrder, setActiveView } = useStore();

  const [fullName, setFullName] = useState(user.name || '');
  const [phoneNumber, setPhoneNumber] = useState(user.phone || '');
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('Room B12, P3 Hostel, KNUST, Kumasi');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('momo');
  const [momoProvider, setMomoProvider] = useState<'mtn' | 'telecel' | 'at'>('mtn');
  const [specialNotes, setSpecialNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const deliveryFee = orderType === 'delivery' ? settings.deliveryFee : 0;
  const grandTotal = cartSubtotal + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMessage('Please enter your phone number.');
      return;
    }
    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      setErrorMessage('Please enter your delivery address.');
      return;
    }
    if (cart.length === 0) {
      setErrorMessage('Your cart is empty. Please add some delicious khebabs first.');
      return;
    }

    try {
      setIsSubmitting(true);
      await placeOrder(
        {
          name: fullName.trim(),
          phone: phoneNumber.trim(),
          deliveryAddress: orderType === 'delivery' ? deliveryAddress.trim() : undefined,
          notes: specialNotes.trim() || undefined
        },
        orderType,
        paymentMethod
      );

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff571a', '#fe9400', '#ffb59e', '#e5e2e1']
      });
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to place order.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-28 px-container-margin-mb flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-lg mb-4 flex items-center justify-between">
        <button
          onClick={() => setActiveView('menu')}
          className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-button-text"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          <span>Back to Menu</span>
        </button>
        <h1 className="font-headline-md text-xl font-bold text-primary">Checkout</h1>
        <div className="w-12" />
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-lg flex flex-col gap-stack-md">
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-error-container/20 border border-error text-error text-xs font-body-md flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Step 1: Contact Information */}
        <section className="bg-[#121212] border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm">
          <h2 className="font-button-text text-sm text-primary-container mb-stack-sm flex items-center gap-2 font-bold">
            <span className="material-symbols-outlined text-[18px]">person</span>
            1. Contact Information
          </h2>
          <div className="flex flex-col gap-stack-sm">
            <div>
              <label className="block text-[11px] font-label-sm text-on-surface-variant mb-1 font-semibold">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Kwame Mensah"
                className="w-full bg-[#1A1A1A] border border-outline-variant rounded-lg p-3 text-on-surface text-sm focus:border-primary-container focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] font-label-sm text-on-surface-variant mb-1 font-semibold">
                Phone Number (for SMS & Rider updates) *
              </label>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. +233 55 123 4567"
                className="w-full bg-[#1A1A1A] border border-outline-variant rounded-lg p-3 text-on-surface text-sm focus:border-primary-container focus:outline-none transition-colors"
              />
            </div>
          </div>
        </section>

        {/* Step 2: Order Type & Delivery Details */}
        <section className="bg-[#121212] border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm">
          <h2 className="font-button-text text-sm text-primary-container mb-stack-sm flex items-center gap-2 font-bold">
            <span className="material-symbols-outlined text-[18px]">local_shipping</span>
            2. Order Type
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <label
              onClick={() => setOrderType('delivery')}
              className={`p-3.5 border rounded-xl text-center cursor-pointer transition-all ${
                orderType === 'delivery'
                  ? 'border-primary-container bg-primary-container/10 text-primary-container font-bold'
                  : 'border-outline-variant bg-[#1A1A1A] text-on-surface-variant hover:border-outline'
              }`}
            >
              <span className="material-symbols-outlined text-[20px] block mb-1">moped</span>
              <span className="font-label-sm text-xs block">Delivery (+GH₵{settings.deliveryFee})</span>
            </label>

            <label
              onClick={() => setOrderType('pickup')}
              className={`p-3.5 border rounded-xl text-center cursor-pointer transition-all ${
                orderType === 'pickup'
                  ? 'border-primary-container bg-primary-container/10 text-primary-container font-bold'
                  : 'border-outline-variant bg-[#1A1A1A] text-on-surface-variant hover:border-outline'
              }`}
            >
              <span className="material-symbols-outlined text-[20px] block mb-1">storefront</span>
              <span className="font-label-sm text-xs block">Pickup (Free)</span>
            </label>
          </div>

          {orderType === 'delivery' ? (
            <div className="mt-stack-sm">
              <label className="block text-[11px] font-label-sm text-on-surface-variant mb-1 font-semibold">
                Delivery Address (KNUST / Kumasi) *
              </label>
              <input
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="e.g. Room B12, P3 Hostel, KNUST, Kumasi"
                className="w-full bg-[#1A1A1A] border border-outline-variant rounded-lg p-3 text-on-surface text-sm focus:border-primary-container focus:outline-none transition-colors"
              />
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-2.5">
              <div className="p-3 rounded-lg bg-surface-container border border-outline-variant/30 text-xs text-on-surface-variant flex items-center justify-between">
                <span>📍 <strong>Pickup Hub:</strong> {settings.branchAddress}</span>
                <a
                  href={settings.googleMapsUrl || 'https://maps.app.goo.gl/uYhgve5txNbswnwCA'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-container font-bold text-xs flex items-center gap-1 underline"
                >
                  <span>Google Maps</span>
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
              <LocationMapCard
                title="KNUST Pickup Point"
                subtitle={settings.branchAddress}
                query="P3 Hostel, KNUST, Kumasi"
                mapsUrl={settings.googleMapsUrl || 'https://maps.app.goo.gl/uYhgve5txNbswnwCA'}
                compact={true}
              />
            </div>
          )}
        </section>

        {/* Step 3: Payment Method */}
        <section className="bg-[#121212] border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm">
          <h2 className="font-button-text text-sm text-primary-container mb-stack-sm flex items-center gap-2 font-bold">
            <span className="material-symbols-outlined text-[18px]">payments</span>
            3. Payment Method (Ghana)
          </h2>
          <div className="flex flex-col gap-2.5">
            {/* Mobile Money */}
            <div
              onClick={() => setPaymentMethod('momo')}
              className={`p-3.5 border rounded-xl cursor-pointer transition-all ${
                paymentMethod === 'momo'
                  ? 'border-primary-container bg-primary-container/10 text-on-surface'
                  : 'border-outline-variant bg-[#1A1A1A] text-on-surface-variant hover:border-outline'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'momo'}
                    onChange={() => setPaymentMethod('momo')}
                    className="text-primary-container focus:ring-primary-container"
                  />
                  <span className="font-body-md text-sm font-semibold">Mobile Money (MTN / Telecel / AT)</span>
                </div>
                <span className="text-xs bg-secondary-container/20 text-secondary px-2 py-0.5 rounded font-bold">Popular</span>
              </div>
              {paymentMethod === 'momo' && (
                <div className="mt-3 pt-3 border-t border-outline-variant/20 flex gap-2">
                  {(['mtn', 'telecel', 'at'] as const).map((prov) => (
                    <button
                      key={prov}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMomoProvider(prov);
                      }}
                      className={`px-3 py-1 rounded text-xs uppercase font-bold ${
                        momoProvider === prov ? 'bg-primary-container text-white' : 'bg-surface-variant text-on-surface-variant'
                      }`}
                    >
                      {prov === 'at' ? 'AirtelTigo' : prov}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Credit / Debit Card */}
            <label
              onClick={() => setPaymentMethod('card')}
              className={`flex items-center justify-between p-3.5 border rounded-xl cursor-pointer transition-all ${
                paymentMethod === 'card'
                  ? 'border-primary-container bg-primary-container/10 text-on-surface'
                  : 'border-outline-variant bg-[#1A1A1A] text-on-surface-variant hover:border-outline'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="text-primary-container focus:ring-primary-container"
                />
                <span className="font-body-md text-sm font-semibold">Visa / Mastercard</span>
              </div>
              <span className="material-symbols-outlined text-[20px]">credit_card</span>
            </label>

            {/* Cash on Delivery / Pickup */}
            <label
              onClick={() => setPaymentMethod('cash')}
              className={`flex items-center justify-between p-3.5 border rounded-xl cursor-pointer transition-all ${
                paymentMethod === 'cash'
                  ? 'border-primary-container bg-primary-container/10 text-on-surface'
                  : 'border-outline-variant bg-[#1A1A1A] text-on-surface-variant hover:border-outline'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                  className="text-primary-container focus:ring-primary-container"
                />
                <span className="font-body-md text-sm font-semibold">
                  {orderType === 'delivery' ? 'Cash on Delivery' : 'Cash at Pickup Counter'}
                </span>
              </div>
              <span className="material-symbols-outlined text-[20px]">local_atm</span>
            </label>
          </div>
        </section>

        {/* Special Instructions Note */}
        <section className="bg-[#121212] border border-outline-variant rounded-xl p-4 shadow-sm">
          <label className="block text-xs font-label-sm text-on-surface-variant mb-1 font-semibold">
            Order Notes (Optional)
          </label>
          <input
            type="text"
            value={specialNotes}
            onChange={(e) => setSpecialNotes(e.target.value)}
            placeholder="e.g. Extra spicy shito, call when at gate..."
            className="w-full bg-[#1A1A1A] border border-outline-variant rounded-lg p-3 text-on-surface text-xs focus:border-primary-container focus:outline-none"
          />
        </section>

        {/* Step 4: Order Summary */}
        <section className="bg-[#121212] border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm">
          <h2 className="font-button-text text-sm text-on-surface mb-stack-sm font-bold">Order Summary</h2>
          <div className="flex flex-col gap-3 mb-4 border-b border-outline-variant/40 pb-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-start text-xs sm:text-sm">
                <div>
                  <p className="font-body-md text-on-surface font-semibold">{item.product.name}</p>
                  <p className="font-label-sm text-[11px] text-on-surface-variant">
                    x{item.quantity} • {item.options.spiceLevel} spice
                    {item.options.selectedExtras.length > 0 && ` • +${item.options.selectedExtras.map((e) => e.name).join(', ')}`}
                  </p>
                </div>
                <p className="font-body-md text-on-surface font-bold">{formatPrice(item.totalPrice)}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 text-xs sm:text-sm">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Delivery Fee ({orderType})</span>
              <span>{deliveryFee > 0 ? formatPrice(deliveryFee) : 'Free'}</span>
            </div>
            <div className="flex justify-between mt-2 pt-2 border-t border-outline-variant font-bold">
              <span className="text-base text-primary-container">Total</span>
              <span className="text-lg text-primary-container">{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </section>

        {/* Fixed / Sticky Bottom Place Order Action */}
        <div className="fixed bottom-0 left-0 w-full bg-[#1A1A1A] border-t border-outline-variant p-4 z-40 flex justify-center">
          <div className="w-full max-w-lg">
            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="w-full bg-[#FF4D00] text-white font-button-text py-4 rounded-xl shadow-lg hover:bg-inverse-primary transition-all active:scale-[0.98] flex justify-center items-center gap-2 disabled:opacity-50 text-base font-bold uppercase tracking-wider"
            >
              {isSubmitting ? (
                <span>Placing Order...</span>
              ) : (
                <>
                  <span>Place Order • {formatPrice(grandTotal)}</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
