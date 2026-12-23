import React from 'react';
import { Product, ProductExtra, SpiceLevel } from '../types';

type Piece = 'beef' | 'slice' | 'chicken' | 'fowl' | 'sausage' | 'gizzard' | 'onion' | 'pepper';

const MID = 40; // every piece is centred on the stick at this height
const GAP = 3;

/** Width of each piece, its shape, and the marks the grill leaves on it. */
const PIECES: Record<Piece, { width: number; draw: React.ReactNode }> = {
  beef: {
    width: 46,
    draw: (
      <>
        <path d="M8 15 L34 12 Q45 14 45 26 L46 54 Q44 66 32 67 L12 68 Q1 66 1 54 L0 28 Q0 17 8 15Z" fill="#7A3A20" />
        <path d="M12 26 L20 56 M27 23 L35 53" stroke="#46190D" strokeWidth="5" strokeLinecap="round" />
      </>
    )
  },
  slice: {
    width: 24,
    draw: (
      <>
        <path d="M7 10 Q20 6 23 20 L24 58 Q21 73 9 71 Q0 68 1 54 L0 24 Q0 13 7 10Z" fill="#8A4426" />
        <path d="M9 22 L15 58" stroke="#4F1E10" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  },
  chicken: {
    width: 48,
    draw: (
      <>
        <path d="M12 13 Q30 7 41 17 Q50 27 47 42 Q50 60 36 67 Q20 72 8 64 Q-3 54 1 38 Q-1 20 12 13Z" fill="#E8963A" />
        <path d="M12 28 L20 56 M27 24 L35 54" stroke="#8C4512" strokeWidth="5" strokeLinecap="round" />
      </>
    )
  },
  fowl: {
    width: 48,
    draw: (
      <>
        <path d="M12 13 Q30 7 41 17 Q50 27 47 42 Q50 60 36 67 Q20 72 8 64 Q-3 54 1 38 Q-1 20 12 13Z" fill="#B4581F" />
        <path d="M12 26 Q24 17 37 25" stroke="#F0A95C" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M15 42 L20 58 M29 40 L34 56" stroke="#6B2A0C" strokeWidth="5" strokeLinecap="round" />
      </>
    )
  },
  sausage: {
    width: 62,
    draw: (
      <>
        <rect y="18" width="62" height="44" rx="21" fill="#B93A26" />
        <path d="M16 28 L22 52 M29 28 L35 52 M42 28 L48 52" stroke="#701A10" strokeWidth="5" strokeLinecap="round" />
      </>
    )
  },
  gizzard: {
    width: 36,
    draw: (
      <>
        <path d="M18 19 Q28 9 35 22 Q38 40 34 57 Q26 70 18 60 Q9 70 2 57 Q-2 40 1 22 Q8 9 18 19Z" fill="#94503F" />
        <path d="M18 26 V54" stroke="#5B271B" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  },
  onion: {
    width: 22,
    draw: (
      <>
        <path d="M11 8 Q22 22 22 40 Q22 58 11 72 Q0 58 0 40 Q0 22 11 8Z" fill="#A3357A" />
        <path d="M11 18 Q17 28 17 40 Q17 52 11 62 Q5 52 5 40 Q5 28 11 18Z" fill="#F6DCEA" />
      </>
    )
  },
  pepper: {
    width: 18,
    draw: (
      <>
        <rect y="12" width="18" height="56" rx="7" fill="#2F8A43" />
        <path d="M6 22 V48" stroke="#8CCB8F" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  }
};

const SPECKS: Record<SpiceLevel, number> = { mild: 0, medium: 2, hot: 5 };
const SPECK_SPOTS = [
  [0.3, 24],
  [0.72, 50],
  [0.55, 33],
  [0.22, 55],
  [0.8, 27]
];

interface StickProps {
  pieces: Piece[];
  spice?: SpiceLevel;
  /** Pieces from this position on slide in when they appear. */
  animateFrom?: number;
  /** Draw pieces from this position on as empty outlines (used for order progress). */
  emptyFrom?: number;
  className?: string;
}

/** One khebab. The handle runs off to the left, so place it in a box that hides overflow. */
export const Stick: React.FC<StickProps> = ({ pieces, spice, animateFrom, emptyFrom, className }) => {
  let x = 0;
  const placed = pieces.map((piece) => {
    const at = x;
    x += PIECES[piece].width + GAP;
    return { piece, at };
  });
  const end = x + 34;

  return (
    <svg viewBox={`0 0 ${end} 80`} className={`overflow-visible ${className ?? ''}`} aria-hidden="true" focusable="false">
      <path d={`M-2000 ${MID - 3} H${end - 12} L${end} ${MID} L${end - 12} ${MID + 3} H-2000Z`} fill="#D9A566" />
      {placed.map(({ piece, at }, index) => (
        <g key={index} transform={`translate(${at} 0)`}>
          <g className={animateFrom !== undefined && index >= animateFrom ? 'piece-in' : undefined}>
            {emptyFrom !== undefined && index >= emptyFrom ? (
              <rect x="1.5" y="14" width={PIECES[piece].width - 3} height="52" rx="12" fill="#fff" stroke="#C9B0BE" strokeWidth="3" />
            ) : (
              <>
                {PIECES[piece].draw}
                {SPECK_SPOTS.slice(0, spice ? SPECKS[spice] : 0).map(([dx, y]) => (
                  <circle key={y} cx={PIECES[piece].width * dx} cy={y} r="3" fill="#E8281E" stroke="#FFC629" strokeWidth="1" />
                ))}
              </>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
};

const YamChips: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 150 100" className={className} aria-hidden="true" focusable="false">
    {[
      [18, 70, -8],
      [52, 74, 4],
      [84, 70, -5],
      [30, 50, 14],
      [68, 52, -14],
      [48, 30, 6]
    ].map(([x, y, turn]) => (
      <g key={`${x}-${y}`} transform={`rotate(${turn} ${x + 24} ${y + 8})`}>
        <rect x={x} y={y} width="50" height="17" rx="5" fill="#F3D27A" stroke="#B9812B" strokeWidth="3" />
      </g>
    ))}
  </svg>
);

const Sobolo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 80 110" className={className} aria-hidden="true" focusable="false">
    <path d="M52 4 L42 40" stroke="#1D6B37" strokeWidth="5" strokeLinecap="round" />
    <path d="M12 24 H68 L62 98 Q61 106 53 106 H27 Q19 106 18 98Z" fill="#fff" />
    <path d="M14 38 H66 L61 96 Q60 102 53 102 H27 Q20 102 19 96Z" fill="#8E1238" />
    <rect x="24" y="44" width="16" height="16" rx="3" fill="#C24A6E" transform="rotate(-12 32 52)" />
    <rect x="42" y="56" width="16" height="16" rx="3" fill="#C24A6E" transform="rotate(16 50 64)" />
  </svg>
);

const STICKS: Record<string, Piece[][]> = {
  'prod-joint-mega-combo': [
    ['beef', 'onion', 'beef', 'pepper', 'beef'],
    ['sausage', 'onion', 'sausage'],
    ['chicken', 'pepper', 'chicken', 'onion', 'chicken'],
    ['gizzard', 'gizzard', 'onion', 'gizzard', 'gizzard']
  ],
  'prod-haven-platter': [
    ['chicken', 'pepper', 'chicken', 'onion', 'chicken'],
    ['sausage', 'onion', 'sausage'],
    ['gizzard', 'gizzard', 'onion', 'gizzard']
  ],
  'prod-mega-mixed-skewer': [['chicken', 'onion', 'beef', 'pepper', 'sausage']],
  'prod-beef-suya': [['slice', 'slice', 'onion', 'slice', 'slice', 'onion', 'slice']],
  'prod-guinea-fowl': [['fowl', 'onion', 'fowl', 'pepper', 'fowl']]
};

const CATEGORY_STICKS: Partial<Record<Product['category'], Piece[][]>> = {
  beef: [['beef', 'onion', 'beef', 'pepper', 'beef']],
  chicken: [['chicken', 'pepper', 'chicken', 'onion', 'chicken']],
  sausage: [['sausage', 'onion', 'sausage']],
  gizzard: [['gizzard', 'gizzard', 'onion', 'gizzard', 'gizzard']],
  combos: STICKS['prod-mega-mixed-skewer']
};

const EXTRA_PIECES: Record<string, Piece[]> = {
  'ext-cow-meat': ['beef'],
  'ext-sausage': ['sausage'],
  'ext-gizzard': ['gizzard'],
  'ext-onions': ['onion'],
  'ext-grilled-veg': ['onion', 'pepper']
};

interface FoodArtProps {
  product: Product;
  extras?: ProductExtra[];
  spice?: SpiceLevel;
}

/** Fills its parent, which sets the height and background. Shows the photo if the item has one. */
export const FoodArt: React.FC<FoodArtProps> = ({ product, extras = [], spice }) => {
  if (product.image) return <img src={product.image} alt="" className="h-full w-full object-cover" loading="lazy" />;
  if (product.category === 'drinks') return <Sobolo className="mx-auto h-full py-2" />;

  const sticks = STICKS[product.id] ?? CATEGORY_STICKS[product.category];
  if (!sticks) return <YamChips className="mx-auto h-full py-2" />;

  const added = extras.flatMap((extra) => EXTRA_PIECES[extra.id] ?? []);
  return (
    <div className="flex h-full flex-col justify-evenly overflow-hidden py-2">
      {sticks.map((pieces, index) => (
        <div key={index} className="flex min-h-0 flex-1 items-center justify-center">
          <Stick
            pieces={index === 0 ? [...pieces, ...added] : pieces}
            animateFrom={index === 0 ? pieces.length : undefined}
            spice={spice}
            className="h-full max-h-[88px] max-w-[88%]"
          />
        </div>
      ))}
    </div>
  );
};
