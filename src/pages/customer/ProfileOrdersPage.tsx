import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatDate } from '../../utils/formatters';

export const ProfileOrdersPage: React.FC = () => {
  const { user, orders, reorder, setActiveView, setTrackingOrderId, updateUserProfile } = useStore();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [phoneInput, setPhoneInput] = useState(user.phone);
  const [emailInput, setEmailInput] = useState(user.email);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: nameInput,
      phone: phoneInput,
      email: emailInput
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-16 px-container-margin-mb md:px-container-margin-dt max-w-6xl mx-auto flex flex-col gap-stack-md">
      {/* Profile Header Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-stack-sm">
        {/* User Info Card */}
        <div className="lg:col-span-2 bg-surface p-6 rounded-2xl border border-surface-variant shadow-lg relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          {isEditingProfile ? (
            <form onSubmit={handleSaveProfile} className="relative z-10 flex flex-col gap-3">
              <h3 className="font-headline-md text-lg font-bold text-on-surface">Edit Profile</h3>
              <div>
                <label className="text-xs text-on-surface-variant font-label-sm">Name</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 text-sm text-on-surface"
                />
              </div>
              <div>
                <label className="text-xs text-on-surface-variant font-label-sm">Phone</label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 text-sm text-on-surface"
                />
              </div>
              <div>
                <label className="text-xs text-on-surface-variant font-label-sm">Email</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 text-sm text-on-surface"
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-xs text-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-primary-container text-on-primary-container font-bold text-xs"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-primary-container shrink-0 shadow-md">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="font-headline-md text-xl md:text-2xl text-on-surface font-extrabold mb-1">
                  {user.name}
                </h2>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  {user.phone}
                </p>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant flex items-center gap-2 mt-1">
                  <span className="material-symbols-outlined text-[16px]">mail</span>
                  {user.email}
                </p>
                <div className="mt-4">
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="bg-surface-variant text-on-surface font-button-text text-xs px-5 py-2 rounded-lg hover:bg-surface-container-highest transition-colors font-semibold"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Spicy Rewards Loyalty Card */}
        <div className="bg-surface p-6 rounded-2xl border border-surface-variant shadow-lg flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider font-bold mb-2">
                Spicy Rewards
              </h3>
              <div className="flex items-end gap-1.5">
                <span className="font-display-lg text-3xl md:text-4xl text-secondary-container font-extrabold">
                  {user.rewardPoints.toLocaleString()}
                </span>
                <span className="font-body-md text-xs text-on-surface-variant pb-1 font-bold">pts</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-secondary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              workspace_premium
            </span>
          </div>

          <div className="mt-4">
            <div className="w-full bg-surface-variant h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-primary-container h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (user.rewardPoints / 1500) * 100)}%` }}
              />
            </div>
            <p className="font-label-sm text-[11px] text-on-surface-variant mt-2 text-right">
              {Math.max(0, 1500 - user.rewardPoints)} pts to Next VIP Tier (Free Platter)
            </p>
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <section className="mb-stack-md">
        <div className="flex justify-between items-center mb-stack-sm">
          <h3 className="font-headline-md text-xl text-on-surface font-bold">Order History</h3>
          <span className="text-xs text-on-surface-variant">{orders.length} total orders</span>
        </div>

        <div className="flex flex-col gap-4">
          {orders.map((order) => {
            const isCompleted = order.status === 'COMPLETED';
            const isCancelled = order.status === 'CANCELLED';

            return (
              <div
                key={order.id}
                className="bg-surface border border-surface-variant rounded-2xl p-5 md:p-6 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center shadow-lg transition-transform hover:-translate-y-0.5 duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-surface-variant flex items-center justify-center shrink-0 border border-outline-variant/30 text-primary">
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      restaurant
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-body-lg text-sm sm:text-base text-on-surface font-bold">
                        {order.items[0]?.product.name || 'Grilled Suya Order'}
                        {order.items.length > 1 && ` + ${order.items.length - 1} more`}
                      </h4>
                      <span
                        className={`font-label-sm text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold flex items-center gap-1 ${
                          isCompleted
                            ? 'bg-tertiary-container/20 text-tertiary border border-tertiary-container/30'
                            : isCancelled
                            ? 'bg-error-container/20 text-error border border-error-container/30'
                            : 'bg-primary-container/20 text-primary-container border border-primary-container/40'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current inline-block" />
                        {order.status}
                      </span>
                    </div>
                    <p className="font-label-sm text-xs text-on-surface-variant mb-1.5">
                      Order #{order.orderNumber} • {formatDate(order.createdAt)}
                    </p>
                    <p className="font-body-md text-xs text-on-surface-variant line-clamp-1">
                      {order.items.map((it) => `${it.quantity}x ${it.product.name}`).join(', ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-3 w-full md:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/20">
                  <span className="font-headline-md text-base sm:text-lg text-on-surface font-extrabold">
                    {formatPrice(order.total)}
                  </span>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => {
                        setTrackingOrderId(order.id);
                        setActiveView('track');
                      }}
                      className="flex-1 sm:flex-initial border border-outline text-on-surface font-button-text text-xs px-4 py-2 rounded-xl hover:bg-surface-variant transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">info</span>
                      <span>Track / Details</span>
                    </button>
                    <button
                      onClick={() => reorder(order)}
                      className="flex-1 sm:flex-initial bg-primary-container text-on-primary-container font-button-text text-xs px-4 py-2 rounded-xl hover:bg-inverse-primary transition-colors flex items-center justify-center gap-1.5 font-bold shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[16px]">replay</span>
                      <span>Order Again</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Account Settings Links */}
      <section>
        <h3 className="font-headline-md text-lg text-on-surface font-bold mb-3">Account Settings</h3>
        <div className="bg-surface border border-surface-variant rounded-2xl overflow-hidden shadow-lg">
          <div className="p-4 hover:bg-surface-variant transition-colors border-b border-surface-variant flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">payments</span>
              <span className="font-body-md text-sm text-on-surface">Payment Methods (MTN MoMo, Card)</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">chevron_right</span>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=P3+Hostel+KNUST+Kumasi"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 hover:bg-surface-variant transition-colors border-b border-surface-variant flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
              <div>
                <span className="font-body-md text-sm text-on-surface block">Saved Addresses (KNUST, Kumasi)</span>
                <span className="text-[11px] text-on-surface-variant">Close to P3 Hostel • Open in Google Maps</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">open_in_new</span>
          </a>

          <div className="p-4 hover:bg-surface-variant transition-colors flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">notifications</span>
              <span className="font-body-md text-sm text-on-surface">Grill Notification Alerts</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">chevron_right</span>
          </div>
        </div>
      </section>
    </div>
  );
};
