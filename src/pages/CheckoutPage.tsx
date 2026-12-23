import React, { useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderType, PaymentMethod } from '../types';
import { describeOptions, formatClock, formatPrice } from '../utils/formatters';
import { navigate } from '../utils/router';
import { usesWhatsApp, whatsAppLink } from '../utils/whatsapp';
import { Field } from '../components/Controls';

/** Ghana numbers: 0551234567 or +233551234567, spaces allowed. */
const isGhanaPhone = (value: string) => /^(0|\+?233)\d{9}$/.test(value.replace(/[\s()-]/g, ''));

const Choice: React.FC<{ name: string; checked: boolean; onChange: () => void; title: string; hint: string }> = ({
  name,
  checked,
  onChange,
  title,
  hint
}) => (
  <label className="choice">
    <input type="radio" name={name} checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-onion" />
    <span>
      <span className="block font-semibold leading-snug">{title}</span>
      <span className="block text-sm text-onion-soft">{hint}</span>
    </span>
  </label>
);

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, settings, user, placeOrder, isOpenNow } = useStore();
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [notes, setNotes] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [payment, setPayment] = useState<PaymentMethod>('momo');
  const [showErrors, setShowErrors] = useState(false);

  const isDelivery = orderType === 'delivery';
  const total = cartSubtotal + (isDelivery ? settings.deliveryFee : 0);
  const handover = isDelivery ? 'when it arrives' : 'when you collect';

  const errors = {
    name: name.trim() ? '' : 'Enter your name so we know whose order it is.',
    phone: isGhanaPhone(phone) ? '' : 'Enter a Ghana phone number, like 055 123 4567.',
    address: !isDelivery || address.trim() ? '' : 'Enter your room and hostel so the rider can find you.'
  };

  const soldOut = cart.filter((item) => !item.product.isAvailable);
  const blocker = !settings.isOpen
    ? settings.closureMessage
    : !isOpenNow
    ? `The grill is closed. You can order from ${formatClock(settings.openingTime)}, and your cart will still be here.`
    : soldOut.length
    ? `${soldOut.map((item) => item.product.name).join(' and ')} just sold out. Remove it from your cart to continue.`
    : '';

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (Object.values(errors).some(Boolean)) {
      setShowErrors(true);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    const order = placeOrder(
      {
        name: name.trim(),
        phone: phone.trim(),
        deliveryAddress: isDelivery ? address.trim() : undefined,
        notes: notes.trim() || undefined
      },
      orderType,
      payment
    );
    // Opened straight from the tap, or browsers block it. The order page has the same link as a fallback.
    if (usesWhatsApp) window.open(whatsAppLink(order), '_blank', 'noopener');
    navigate(`/orders/${order.id}`, { replace: true });
  };

  if (cart.length === 0) {
    return (
      <div className="page flex flex-col items-start gap-4 py-16">
        <h1 className="text-3xl font-extrabold">Your cart is empty</h1>
        <p className="text-onion-soft">Add something from the menu, then come back to check out.</p>
        <a href="#/" className="btn-primary">
          See the menu
        </a>
      </div>
    );
  }

  const submitButton = (
    <button type="submit" form="checkout" disabled={!!blocker} className="btn-primary min-h-[56px] w-full text-lg">
      {usesWhatsApp ? 'Order on WhatsApp' : 'Place order'} <span className="tabular-nums">{formatPrice(total)}</span>
    </button>
  );
  const blockerNote = blocker && (
    <p role="alert" className="rounded-xl bg-pepper-wash p-3 font-semibold text-pepper-dark">
      {blocker}
    </p>
  );

  return (
    <div className="page pb-44 pt-4 lg:pb-16">
      <a href="#/" className="-ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 font-semibold hover:bg-onion-wash">
        <ArrowLeft size={20} /> Back to menu
      </a>
      <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">Checkout</h1>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <form id="checkout" ref={formRef} onSubmit={submit} noValidate className="flex max-w-xl flex-col gap-10">
          <fieldset>
            <legend className="mb-3 text-xl font-bold">How do you want it?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              <Choice
                name="type"
                checked={isDelivery}
                onChange={() => setOrderType('delivery')}
                title="Delivery"
                hint={settings.deliveryFee ? `${formatPrice(settings.deliveryFee)}, brought to you` : 'Free, brought to you'}
              />
              <Choice
                name="type"
                checked={!isDelivery}
                onChange={() => setOrderType('pickup')}
                title="Pickup"
                hint={settings.branchAddress}
              />
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-3 text-xl font-bold">Your details</legend>
            <Field
              label="Name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={showErrors ? errors.name : ''}
            />
            <Field
              label="Phone number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="055 123 4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={showErrors ? errors.phone : ''}
            />
            {isDelivery && (
              <Field
                label="Room and hostel, or address"
                autoComplete="street-address"
                placeholder="Room B12, P3 Hostel"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                error={showErrors ? errors.address : ''}
              />
            )}
            <Field
              label={isDelivery ? 'Note for the rider (optional)' : 'Note for the grill (optional)'}
              placeholder={isDelivery ? 'Call when you reach the gate' : ''}
              maxLength={160}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-xl font-bold">How will you pay?</legend>
            <p className="mb-3 text-onion-soft">You pay {handover}. Nothing is charged on this page.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <Choice name="payment" checked={payment === 'momo'} onChange={() => setPayment('momo')} title="Mobile money" hint="MTN, Telecel or AT" />
              <Choice name="payment" checked={payment === 'cash'} onChange={() => setPayment('cash')} title="Cash" hint="Bring change if you can" />
            </div>
          </fieldset>
        </form>

        <section aria-labelledby="summary-title" className="h-fit rounded-3xl bg-onion-wash p-6 lg:sticky lg:top-24">
          <h2 id="summary-title" className="text-xl font-bold">
            Your order
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <div>
                  <p className="font-semibold leading-snug">
                    {item.quantity} × {item.product.name}
                  </p>
                  <p className="text-sm text-onion-soft">{describeOptions(item)}</p>
                </div>
                <span className="tabular-nums">{formatPrice(item.totalPrice)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-1 border-t border-onion-line pt-4 tabular-nums">
            <dt>Subtotal</dt>
            <dd className="text-right">{formatPrice(cartSubtotal)}</dd>
            <dt>{isDelivery ? 'Delivery' : 'Pickup'}</dt>
            <dd className="text-right">{isDelivery && settings.deliveryFee ? formatPrice(settings.deliveryFee) : 'Free'}</dd>
            <dt className="mt-2 text-xl font-extrabold">Total</dt>
            <dd className="mt-2 text-right text-xl font-extrabold">{formatPrice(total)}</dd>
          </dl>
          <div className="mt-6 hidden flex-col gap-3 lg:flex">
            {blockerNote}
            {submitButton}
          </div>
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 flex flex-col gap-3 border-t border-onion-line bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        {blockerNote}
        {submitButton}
      </div>
    </div>
  );
};
