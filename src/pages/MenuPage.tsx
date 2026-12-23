import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MENU_SECTIONS } from '../data/initialData';
import { formatClock, formatPrice } from '../utils/formatters';
import { Stick } from '../components/FoodArt';
import { InstallBanner } from '../components/InstallBanner';
import { MenuItem } from '../components/MenuItem';

const FEATURED_ID = 'prod-joint-mega-combo';

const Hero: React.FC = () => {
  const { settings, isOpenNow } = useStore();
  const closing = formatClock(settings.closingTime);
  const status = isOpenNow
    ? `Open now, until ${closing}`
    : settings.isOpen
    ? `Closed right now. We open at ${formatClock(settings.openingTime)}.`
    : settings.closureMessage;

  return (
    <section className="overflow-x-clip bg-[linear-gradient(theme(colors.kiosk.DEFAULT)_calc(100%-3rem),white_0)] md:bg-[linear-gradient(theme(colors.kiosk.DEFAULT)_calc(100%-4.5rem),white_0)]">
      <div className="page pt-8 md:pt-14">
        <h1 className="max-w-[13ch] font-sign text-[clamp(2.25rem,10.5vw,5.25rem)] leading-[1.02] [text-wrap:balance]">
          Khebabs off the charcoal till {closing}
        </h1>
        <p className="mt-4 max-w-md text-lg leading-snug md:mt-6 md:text-xl">
          Pick your meat, your pepper and your extras. Collect near P3 Hostel or get it brought to your room.
        </p>
        <p className="mt-4 flex items-center gap-2.5 font-bold md:mt-6">
          <span className={`h-3 w-3 shrink-0 rounded-full ${isOpenNow ? 'bg-leaf' : 'bg-pepper'}`} aria-hidden="true" />
          {status}
        </p>
        <div className="skewer-in mt-6 h-24 md:mt-8 md:h-36">
          <Stick
            className="h-full"
            pieces={['beef', 'onion', 'chicken', 'pepper', 'sausage', 'onion', 'gizzard', 'gizzard', 'pepper', 'beef', 'onion', 'chicken']}
          />
        </div>
      </div>
    </section>
  );
};

const SectionNav: React.FC<{ sections: typeof MENU_SECTIONS }> = ({ sections }) => {
  const [current, setCurrent] = useState(sections[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The section that crosses a line just under the sticky bars.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-160px 0px -75% 0px' }
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && button) list.scrollTo({ left: button.offsetLeft - list.clientWidth / 2 + button.clientWidth / 2 });
  }, [current]);

  const goTo = (id: string) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <nav aria-label="Menu sections" className="sticky top-16 z-20 mt-6 border-b border-onion-line bg-white">
      <div ref={listRef} className="page no-scrollbar relative flex gap-1 overflow-x-auto py-2">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => goTo(id)}
            aria-current={current === id ? 'true' : undefined}
            className="min-h-[44px] shrink-0 rounded-full px-4 font-semibold text-onion-soft hover:bg-onion-wash aria-[current]:bg-onion aria-[current]:text-white"
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export const MenuPage: React.FC = () => {
  const { products, cartCount, cartSubtotal, setIsCartOpen } = useStore();
  const sections = React.useMemo(
    () => MENU_SECTIONS.filter(({ categories }) => products.some((p) => categories.includes(p.category))),
    [products]
  );

  return (
    <>
      <Hero />
      <SectionNav sections={sections} />
      <div className="page flex flex-col gap-12 py-8 md:gap-16 md:py-10">
        {sections.map(({ id, label, categories }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="mb-5 text-2xl font-extrabold md:text-3xl">
              {label}
            </h2>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {products
                .filter((p) => categories.includes(p.category))
                .sort((a, b) => Number(b.id === FEATURED_ID) - Number(a.id === FEATURED_ID))
                .map((product) => (
                  <MenuItem key={product.id} product={product} featured={product.id === FEATURED_ID} />
                ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="page">
        <InstallBanner />
      </div>

      {cartCount > 0 && (
        <div className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 md:hidden">
          <button type="button" onClick={() => setIsCartOpen(true)} className="btn-primary min-h-[56px] w-full justify-between shadow-lg">
            <span>
              View cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
            </span>
            <span className="tabular-nums">{formatPrice(cartSubtotal)}</span>
          </button>
        </div>
      )}
    </>
  );
};
