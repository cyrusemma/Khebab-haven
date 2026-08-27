import React from 'react';
import { useStore } from '../../context/StoreContext';
import { FoodCard } from '../../components/customer/FoodCard';
import { LocationMapCard } from '../../components/common/LocationMapCard';

export const HomePage: React.FC = () => {
  const { setActiveView, products, setSelectedProductForModal, settings } = useStore();

  const specialProducts = products.filter((p) => p.isSpecial || p.isPopular).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      {/* 1. Hero Section */}
      <section className="relative h-[65vh] md:h-[75vh] flex items-center justify-center text-center overflow-hidden">
        {/* Background Image with embers & overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-1000 scale-105"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDOPi8pgZT0G6bnx5ssvOhKA67fsnbqlrMahyQ37v-uHmHIFfjDRP91D9YGxGIwDlc0W5MhoFBiLfA1_6RA6KGwIaxgQSvXJBTQII0s3VP-zSgu6ZkAcldZoBGPcK6Ej_xWhfiM34ZoxZp_vNIm7Gxp3m4tFdogDI6CjDJoeJ2cVRNLrIbPezWy2AMMQM3M9oI7Fhkn_SkoBVVIHc19PkdWaj8sF9lVcMPNhxWiAZazzH1O9_Gv2sew')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-3xl px-container-margin-mb md:px-container-margin-dt flex flex-col items-center gap-4 md:gap-6 pt-10">
          <div className="inline-flex items-center gap-2 bg-primary-container/20 border border-primary-container/40 px-3.5 py-1 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-ping" />
            <span className="font-label-sm text-xs text-primary-container font-bold uppercase tracking-wider">
              {settings.isOpen ? '🔥 The Charcoal Grill is Hot' : 'Grill Resting • Opening at 4:00 PM'}
            </span>
          </div>

          <h1 className="font-display-lg-mobile text-3xl sm:text-4xl md:font-display-lg md:text-5xl lg:text-6xl text-on-background font-extrabold tracking-tight leading-tight">
            Hot. Fresh. <br />
            <span className="text-primary-container">Grilled Your Way.</span>
          </h1>

          <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant max-w-xl">
            Authentic Ghanaian street food, spicy cow meat, glazed chicken suya, and 4-in-1 combos slow-grilled over hardwood coals.
          </p>

          <div className="flex flex-row gap-3 sm:gap-4 mt-2">
            <button
              onClick={() => setActiveView('menu')}
              className="bg-primary-container text-on-primary-container font-button-text text-sm sm:text-base px-7 py-3.5 rounded-full hover:bg-inverse-primary transition-all duration-200 shadow-[0_0_20px_rgba(255,87,26,0.35)] active:scale-95 font-bold"
            >
              Order Now
            </button>
            <button
              onClick={() => setActiveView('menu')}
              className="border border-outline-variant bg-surface-container/50 backdrop-blur-sm text-on-background font-button-text text-sm sm:text-base px-7 py-3.5 rounded-full hover:bg-surface-variant hover:border-primary transition-colors duration-200"
            >
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* 2. Quick Category Scroll Bar */}
      <section className="py-4 border-y border-outline-variant/30 bg-surface-container-lowest/80 backdrop-blur-sm sticky top-16 z-20 px-container-margin-mb md:px-container-margin-dt">
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto hide-scrollbar">
          <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant shrink-0 mr-1 hidden sm:inline">
            Categories:
          </span>
          {['All', 'Chicken', 'Beef', 'Sausage', 'Gizzard', 'Combos', 'Drinks'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveView('menu')}
              className="whitespace-nowrap px-5 py-1.5 rounded-full text-xs font-label-sm font-semibold transition-all duration-200 bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:border-primary-container hover:text-primary"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Chef's Specials (Bento Showcase) */}
      <section className="py-stack-md md:py-stack-lg px-container-margin-mb md:px-container-margin-dt max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-stack-md">
          <div>
            <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
              <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
              <span>Featured Selection</span>
            </div>
            <h2 className="font-headline-md text-2xl md:text-3xl text-on-background font-bold">
              Chef's Specials
            </h2>
          </div>
          <button
            onClick={() => setActiveView('menu')}
            className="text-primary hover:text-primary-container font-label-sm text-sm font-semibold flex items-center gap-1 transition-colors"
          >
            Full Menu <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {specialProducts.map((prod) => (
            <FoodCard key={prod.id} product={prod} />
          ))}

          {/* 4-in-1 Combo Featured Banner Card */}
          <div
            onClick={() => {
              const combo = products.find((p) => p.id === 'prod-joint-mega-combo') || products.find((p) => p.category === 'combos') || products[0];
              setSelectedProductForModal(combo);
            }}
            className="md:col-span-2 lg:col-span-2 relative rounded-2xl overflow-hidden border border-primary-container/40 group cursor-pointer h-72 md:h-80 shadow-2xl card-interactive"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYw_ptDuM0BGmmVamLPtuhLVMLu80ZIGyRi9_mHiIb7m-mo5HX1YUBir40u_HQvhI6BfW3J9qYLkRq9L38yMSTX06F6XFTdMqNfWRO0ANFW3BtcyDGsMZPJKy8UKNoRdINbFAhTMZjJo30kbs_UxOgi9SUXTiCysb9eP2J1ryjfGRF87X7vIwBAMkqwmvYbubUw6pFpb_ocodaCBi99njKwLWRHCN3mDpRFFfgPgc1aWRkKKxKVZn0')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end">
              <div>
                <span className="bg-primary-container text-on-primary-container font-label-sm text-xs px-3.5 py-1.5 rounded-full border border-primary-container/40 backdrop-blur-md mb-2 inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wide pulse-ember shadow-lg">
                  <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    local_fire_department
                  </span>
                  <span>CLIENT COMBO SPECIAL • 4-IN-1</span>
                </span>
                <h3 className="font-headline-md text-xl md:text-2xl text-on-background font-extrabold group-hover:text-primary-container transition-colors">
                  The Joint 4-in-1 Mega Combo
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1 max-w-md">
                  Cow Meat + Smoked Sausage + Tender Chicken + Peppered Gizzard — all grilled over hot coals.
                </p>
              </div>
              <div className="bg-primary-container text-on-primary-container px-5 py-3 rounded-xl font-button-text font-extrabold text-lg shadow-xl shrink-0 fire-glow group-hover:scale-105 transition-transform">
                GH₵ 50
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section className="py-stack-lg px-container-margin-mb md:px-container-margin-dt bg-surface-container-lowest border-t border-outline-variant/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-stack-lg">
            <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-bold">
              Seamless Ordering
            </span>
            <h2 className="font-headline-md text-2xl md:text-3xl text-on-background mt-1 font-bold">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-surface-container-high border border-outline-variant flex items-center justify-center mb-4 text-primary group-hover:border-primary-container transition-colors">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  restaurant_menu
                </span>
              </div>
              <h4 className="font-headline-md text-sm font-bold mb-1 text-on-surface">1. Browse Menu</h4>
              <p className="font-body-md text-xs text-on-surface-variant">Find your favorite suya and grilled meats.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-surface-container-high border border-outline-variant flex items-center justify-center mb-4 text-primary group-hover:border-primary-container transition-colors">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  tune
                </span>
              </div>
              <h4 className="font-headline-md text-sm font-bold mb-1 text-on-surface">2. Customize</h4>
              <p className="font-body-md text-xs text-on-surface-variant">Choose your spice level and delicious add-ons.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-surface-container-high border border-outline-variant flex items-center justify-center mb-4 text-primary group-hover:border-primary-container transition-colors">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  shopping_bag
                </span>
              </div>
              <h4 className="font-headline-md text-sm font-bold mb-1 text-on-surface">3. Fast Checkout</h4>
              <p className="font-body-md text-xs text-on-surface-variant">Pay securely with MoMo, Card, or Cash.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-surface-container-high border border-outline-variant flex items-center justify-center mb-4 text-primary group-hover:border-primary-container transition-colors">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  local_shipping
                </span>
              </div>
              <h4 className="font-headline-md text-sm font-bold mb-1 text-on-surface">4. Live Tracking</h4>
              <p className="font-body-md text-xs text-on-surface-variant">Track your order live from grill to doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5. Campus Location & Google Maps Section */}
      <section className="py-stack-lg px-container-margin-mb md:px-container-margin-dt max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
          <div>
            <div className="flex items-center gap-2 text-primary font-label-sm text-xs font-bold uppercase tracking-wider mb-1">
              <span className="material-symbols-outlined text-[18px]">pin_drop</span>
              <span>Find Us on KNUST Campus</span>
            </div>
            <h3 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-on-surface font-extrabold">
              Pickup Hub & Live Location
            </h3>
          </div>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant max-w-md">
            Located conveniently close to P3 Hostel on KNUST campus. Tap below to launch turn-by-turn directions directly in Google Maps.
          </p>
        </div>

        <LocationMapCard
          title="The Joint Khebab • KNUST Grill Spot"
          subtitle={settings.branchAddress}
          query="P3 Hostel, KNUST, Kumasi"
          mapsUrl={settings.googleMapsUrl || 'https://maps.app.goo.gl/uYhgve5txNbswnwCA'}
        />
      </section>

      {/* 5. Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant py-stack-lg px-container-margin-mb md:px-container-margin-dt mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <a
            href={settings.googleMapsUrl || 'https://maps.app.goo.gl/uYhgve5txNbswnwCA'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group hover:opacity-90 transition-opacity cursor-pointer"
            title="Open in Google Maps"
          >
            <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>
              location_on
            </span>
            <div>
              <h4 className="font-headline-md text-sm font-bold text-on-surface flex items-center gap-1.5 justify-center md:justify-start">
                <span>The Joint Khebab • {settings.branchName}</span>
                <span className="material-symbols-outlined text-xs text-primary">open_in_new</span>
              </h4>
              <p className="font-body-md text-xs text-on-surface-variant group-hover:text-primary transition-colors">
                {settings.branchAddress} (Tap for Google Maps)
              </p>
            </div>
          </a>

          <div className="text-xs text-on-surface-variant">
            <p className="font-bold text-on-surface">Hours of Operation</p>
            <p className="mt-0.5">Mon–Sun: {settings.openingTime} – {settings.closingTime}</p>
            <p className="text-primary font-semibold mt-0.5">Late Night Delivery Available</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-outline-variant/30 text-center font-label-sm text-[11px] text-on-surface-variant">
          © {new Date().getFullYear()} The Joint Khebab Ghana. All rights reserved. Built for PWA excellence.
        </div>
      </footer>
    </div>
  );
};
