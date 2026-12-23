import { BusinessSettings, Category, Product, ProductExtra, SpiceLevel, UserProfile } from '../types';

export const BRAND = 'The Joint Khebab';

/**
 * The stall's WhatsApp number, with 233 in place of the first 0 and no plus or spaces.
 * While this is empty, orders stay on the customer's device and never reach the stall.
 */
export const WHATSAPP_NUMBER: string = '';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'combos', label: 'Combos' },
  { id: 'beef', label: 'Beef' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'sausage', label: 'Sausage' },
  { id: 'gizzard', label: 'Gizzard' },
  { id: 'sides', label: 'Sides' },
  { id: 'drinks', label: 'Drinks' }
];

export const ALL_SPICE_LEVELS: SpiceLevel[] = ['mild', 'medium', 'hot'];

/** How the customer menu is laid out. Staff still sort items by the categories above. */
export const MENU_SECTIONS: { id: string; label: string; categories: Category[] }[] = [
  { id: 'combos', label: 'Combos', categories: ['combos'] },
  { id: 'khebabs', label: 'Khebabs', categories: ['beef', 'chicken', 'sausage', 'gizzard'] },
  { id: 'sides', label: 'Sides and drinks', categories: ['sides', 'drinks'] }
];

const EXTRA = {
  beef: { id: 'ext-cow-meat', name: 'Extra cow meat piece', price: 5 },
  sausage: { id: 'ext-sausage', name: 'Extra sausage piece', price: 4 },
  gizzard: { id: 'ext-gizzard', name: 'Extra gizzard piece', price: 3 },
  pepper: { id: 'ext-pepper', name: 'Extra suya pepper', price: 1 },
  redOnion: { id: 'ext-onions', name: 'Extra red onions', price: 1 },
  grilledVeg: { id: 'ext-grilled-veg', name: 'Grilled onions and bell peppers', price: 2 },
  yam: { id: 'ext-yam', name: 'Fried yam', price: 5 },
  jollof: { id: 'ext-jollof', name: 'Jollof rice', price: 10 },
  kelewele: { id: 'ext-kelewele', name: 'Kelewele', price: 5 },
  sobolo: { id: 'ext-sobolo', name: 'Chilled sobolo', price: 5 }
} satisfies Record<string, ProductExtra>;

/** Extras given to items that staff add from the menu page. */
export const DEFAULT_EXTRAS: ProductExtra[] = [EXTRA.pepper, EXTRA.redOnion];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-joint-mega-combo',
    name: 'The Joint 4-in-1',
    category: 'combos',
    description: 'One stick each of cow meat, beef sausage, chicken and peppered gizzard.',
    basePrice: 50,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.sobolo, EXTRA.yam, EXTRA.jollof]
  },
  {
    id: 'prod-haven-platter',
    name: 'Mixed platter',
    category: 'combos',
    description: 'Chicken, beef sausage and peppered gizzard khebabs with fried yam and shito.',
    basePrice: 35,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.sobolo, EXTRA.jollof]
  },
  {
    id: 'prod-mega-mixed-skewer',
    name: 'Mega mixed khebab',
    category: 'combos',
    description: 'Big chunks of chicken, beef and sausage with bell peppers, all on one stick.',
    basePrice: 20,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.jollof, EXTRA.kelewele]
  },
  {
    id: 'prod-cow-meat-khebab',
    name: 'Cow meat khebab',
    category: 'beef',
    description: 'Tender local cow meat in suya spice, grilled slowly over charcoal.',
    basePrice: 10,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.pepper, EXTRA.redOnion]
  },
  {
    id: 'prod-beef-suya',
    name: 'Beef suya',
    category: 'beef',
    description: 'Thin slices of steak coated in dry yaji spice and seared fast.',
    basePrice: 10,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.redOnion, EXTRA.pepper]
  },
  {
    id: 'prod-chicken-khebab',
    name: 'Chicken khebab',
    category: 'chicken',
    description: 'Chicken breast marinated in a spicy peanut blend.',
    basePrice: 5,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.beef, EXTRA.sausage, EXTRA.gizzard, EXTRA.pepper, EXTRA.grilledVeg]
  },
  {
    id: 'prod-guinea-fowl',
    name: 'Guinea fowl khebab',
    category: 'chicken',
    description: 'Local guinea fowl brushed with a sticky tamarind and ginger glaze.',
    basePrice: 15,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.yam]
  },
  {
    id: 'prod-sausage-skewer',
    name: 'Beef sausage khebab',
    category: 'sausage',
    description: 'Smoky beef sausage, scored, grilled and dusted with dry rub.',
    basePrice: 10,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.beef, EXTRA.sausage, EXTRA.pepper]
  },
  {
    id: 'prod-spicy-gizzard',
    name: 'Peppered gizzard khebab',
    category: 'gizzard',
    description: 'Chewy chicken gizzard in a coarse hot pepper rub.',
    basePrice: 5,
    isAvailable: true,
    availableSpiceLevels: ALL_SPICE_LEVELS,
    availableExtras: [EXTRA.beef, EXTRA.yam, EXTRA.pepper]
  },
  {
    id: 'prod-yam-chips',
    name: 'Yam chips',
    category: 'sides',
    description: 'Thick-cut yam, fried twice until crisp, with shito.',
    basePrice: 5,
    isAvailable: true
  },
  {
    id: 'prod-sobolo-drink',
    name: 'Chilled sobolo',
    category: 'drinks',
    description: 'Hibiscus brewed with ginger, cloves, pineapple and mint. Served ice cold.',
    basePrice: 5,
    isAvailable: true
  }
];

export const EMPTY_USER: UserProfile = { name: '', phone: '', address: '' };

export const INITIAL_SETTINGS: BusinessSettings = {
  isOpen: true,
  openingTime: '16:00',
  closingTime: '02:00',
  closureMessage: 'We’ve paused orders for now. Please check back soon.',
  deliveryFee: 5,
  branchName: 'KNUST Campus',
  branchAddress: 'Close to P3 Hostel, KNUST, Kumasi',
  googleMapsUrl: 'https://maps.app.goo.gl/uYhgve5txNbswnwCA',
  isSoundEnabled: true
};
