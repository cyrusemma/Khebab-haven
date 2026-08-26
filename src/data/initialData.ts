import { Product, Order, UserProfile, BusinessSettings } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-chicken-khebab',
    name: 'Spicy Chicken Khebab',
    category: 'chicken',
    description: 'Signature charcoal-grilled chicken breast, marinated in our secret spicy peanut blend and glazed over hot glowing coals.',
    basePrice: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-ZncSRADguTbjNpq3ggmU0bkss1iTegnNQS45yJue6EecdA9ij34gILphf4zs3aw-t2vFrCjFqZsqp2lTnSD0LHdz-ECBnbe4W63dnu_WWU-yO0zADD3pm8afpd2m2PStGfJELKVscK51IyxLaWp9C8-9OghwUIZ-phMiI92H_A01nSx2u6snaTTZsk5SSKHgDP9Rv9uVTcwtWzQw8p0viuqh7XETaOZSmjxy0URVW1N8WM9V3eDG',
    imageAlt: 'Succulent spiced chicken khebab skewer resting on rustic charcoal grill with glowing embers',
    isAvailable: true,
    isPopular: true,
    isSpecial: true,
    prepTimeMinutes: 15,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-cow-meat', name: 'Extra Cow Meat Piece', price: 5 },
      { id: 'ext-sausage', name: 'Extra Sausage Piece', price: 4 },
      { id: 'ext-gizzard', name: 'Extra Gizzard Piece', price: 3 },
      { id: 'ext-pepper', name: 'Extra Suya Pepper', price: 1 },
      { id: 'ext-onions', name: 'Grilled Onions & Bell Peppers', price: 2 }
    ]
  },
  {
    id: 'prod-sausage-skewer',
    name: 'Smoked Beef Sausage',
    category: 'sausage',
    description: 'Premium beef sausage, locally sourced and scored, grilled over hot coals for a taut, smoky finish and dusted with dry rub.',
    basePrice: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdzsdUlKqmXMLgZTRJyIUx-1ChYFX1XJP0H4CRGN5xxYcu8BtEWtZUGhdw_-mipVL4n9PAo1NSDO2jFIAK-AsaZVO_0W1qkt5313a2U1fFPVB0vVwOGnFJ_fYAYVg21ma963iwZzLUKRarM3qGZD2JthB3H5zr8qm0N0m77i-EeGjjwJoEvrwQ22Zo_EG3XFw0AQAaW-WmWSS2Vbq9vkf2R4_XoNzs4ReI3FTcrd2qVM-lK9ozqQZ8',
    imageAlt: 'Premium beef sausage khebab sizzled over hot charcoal grill',
    isAvailable: true,
    isPopular: true,
    prepTimeMinutes: 10,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-cow-meat', name: 'Extra Cow Meat Piece', price: 5 },
      { id: 'ext-sausage', name: 'Extra Sausage Piece', price: 4 },
      { id: 'ext-pepper', name: 'Extra Pepper Dip', price: 1 }
    ]
  },
  {
    id: 'prod-spicy-gizzard',
    name: 'Peppered Gizzard Khebab',
    category: 'gizzard',
    description: 'Tender, chewy chicken gizzards generously coated in our signature coarse hot pepper rub and fresh aromatics.',
    basePrice: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxzWpWmsJI0UhwdPAmVkwhBRcrweWoRsGZa7lx5vtzLTJrlSaTTZG8-WMz8PRZPpQzgZa00Z5Laq6er2Gmx6-wllQbjJV92CunqtaGjcnf9liG5AEyjuHrTJSfVEzwmtdtlz4D_nV1ZOqGk6vRv5BnttUJYBxxb0NJ4p_TYJza9SynbyzS9_f-PpeJwWijxnrkDPV2-Z1re8qpffs1gF1huPf-iIFMVGO3O6Evn8XkGmJxM7-UU0Qt',
    imageAlt: 'Culinary shot of spicy peppered gizzard khebab with fresh aromatics',
    isAvailable: true,
    isPopular: true,
    isSpecial: true,
    prepTimeMinutes: 15,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-cow-meat', name: 'Extra Cow Meat Piece', price: 5 },
      { id: 'ext-yam', name: 'Side Fried Yam', price: 5 },
      { id: 'ext-pepper', name: 'Extra Hot Pepper', price: 1 }
    ]
  },
  {
    id: 'prod-mega-mixed-skewer',
    name: 'Mega Mixed Khebab Skewer',
    category: 'mixed',
    description: 'Large chunks of charred chicken, beef, sausage, and caramelized bell peppers on a sleek skewer with spicy dipping sauce.',
    basePrice: 20,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNjAfOw73xOrCSq-rB0UuIdWJMf_t4WtHSEoSiodQ7eoKSoxkryxRj6Pss0WUerIgx5lomdmUE4Sks-8RqFODovVPShwDRgTLkH1tfvUQZWnkKTauYVDdf92P2o0sGBSFWnEP5AC50f1LoQwEg8sl8oel4g5Qb_KVZbkSsfCFhE4fyo2ALw4ZqCKFlZVg633AGsJom8gK354-HWISl5-X_lW1D9Py_lEX_UIFsmxXaEgsu11XT6z6V',
    imageAlt: 'Mega Mixed Khebab Skewer with chicken, beef, sausage, and bell peppers on a dark slate plate',
    isAvailable: true,
    isPopular: true,
    isSpecial: true,
    prepTimeMinutes: 20,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-jollof', name: 'Side Jollof Rice', price: 10 },
      { id: 'ext-kelewele', name: 'Side Kelewele (Spicy Plantain)', price: 5 }
    ]
  },
  {
    id: 'prod-beef-suya',
    name: 'Spicy Beef Khebab Suya',
    category: 'beef',
    description: 'Thinly sliced tender steak cutlets coated in traditional Yaji dry spice, quickly seared over open hardwood fire.',
    basePrice: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZk4acBnjuzzRHtPz0_GoX6GCmSYtOm6ymzZvqCS4n5PjqoiTFrg3WQRVETnALL6sjfBm8Ukr4mjFQn0WrvVNGGnoAUhDKJTRuj1F72KuPX5SYmCjQnCeCDWQ-tg2pt2O-RQt3ATbfYX5lWH5tR8VyaiWU1_Py-LbaJRxfvbiytkQ2UiBFq_BWV0-bbJHJXd6yZpirzRQqQj6rZ0LCy2B-OEsl4hc_L0g6w1kqO4b2FmFxydhFhkYD',
    imageAlt: 'Premium beef suya khebab sizzling over charcoal with fiery orange tones',
    isAvailable: true,
    isPopular: true,
    prepTimeMinutes: 12,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-onions', name: 'Extra Fresh Red Onions', price: 1 },
      { id: 'ext-pepper', name: 'Extra Suya Spice Powder', price: 1 }
    ]
  },
  {
    id: 'prod-cow-meat-khebab',
    name: 'Spicy Cow Meat Khebab',
    category: 'beef',
    description: 'Charcoal-grilled tender local cow meat seasoned in our traditional suya spice rub and slow-seared over glowing hardwood coals.',
    basePrice: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZk4acBnjuzzRHtPz0_GoX6GCmSYtOm6ymzZvqCS4n5PjqoiTFrg3WQRVETnALL6sjfBm8Ukr4mjFQn0WrvVNGGnoAUhDKJTRuj1F72KuPX5SYmCjQnCeCDWQ-tg2pt2O-RQt3ATbfYX5lWH5tR8VyaiWU1_Py-LbaJRxfvbiytkQ2UiBFq_BWV0-bbJHJXd6yZpirzRQqQj6rZ0LCy2B-OEsl4hc_L0g6w1kqO4b2FmFxydhFhkYD',
    imageAlt: 'Sizzling spicy cow meat khebab skewer over hot charcoal fire',
    isAvailable: true,
    isPopular: true,
    isSpecial: true,
    prepTimeMinutes: 15,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-pepper', name: 'Extra Suya Spice Powder', price: 1 },
      { id: 'ext-onions', name: 'Extra Fresh Red Onions', price: 1 }
    ]
  },
  {
    id: 'prod-joint-mega-combo',
    name: 'The Joint 4-in-1 Mega Combo',
    category: 'combos',
    description: 'The ultimate client special! Satisfy your cravings with Cow Meat, Smoked Beef Sausage, Tender Chicken, and Peppered Gizzard — all charcoal-grilled for just GH₵ 50.',
    basePrice: 50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYw_ptDuM0BGmmVamLPtuhLVMLu80ZIGyRi9_mHiIb7m-mo5HX1YUBir40u_HQvhI6BfW3J9qYLkRq9L38yMSTX06F6XFTdMqNfWRO0ANFW3BtcyDGsMZPJKy8UKNoRdINbFAhTMZjJo30kbs_UxOgi9SUXTiCysb9eP2J1ryjfGRF87X7vIwBAMkqwmvYbubUw6pFpb_ocodaCBi99njKwLWRHCN3mDpRFFfgPgc1aWRkKKxKVZn0',
    imageAlt: 'The Joint 4-in-1 Mega Combo with cow meat, sausage, chicken, and gizzard on a serving platter',
    isAvailable: true,
    isPopular: true,
    isSpecial: true,
    prepTimeMinutes: 20,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-sobolo', name: 'Add Chilled Sobolo Drink', price: 5 },
      { id: 'ext-yam', name: 'Add Fried Yam Portion', price: 5 },
      { id: 'ext-jollof', name: 'Add Jollof Rice Portion', price: 10 }
    ]
  },
  {
    id: 'prod-haven-platter',
    name: 'The Joint Special Mixed Platter',
    category: 'combos',
    description: 'The ultimate charcoal feast! Chicken khebabs, smoked beef sausages, and peppered gizzards served with fried yam and shito.',
    basePrice: 35,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYw_ptDuM0BGmmVamLPtuhLVMLu80ZIGyRi9_mHiIb7m-mo5HX1YUBir40u_HQvhI6BfW3J9qYLkRq9L38yMSTX06F6XFTdMqNfWRO0ANFW3BtcyDGsMZPJKy8UKNoRdINbFAhTMZjJo30kbs_UxOgi9SUXTiCysb9eP2J1ryjfGRF87X7vIwBAMkqwmvYbubUw6pFpb_ocodaCBi99njKwLWRHCN3mDpRFFfgPgc1aWRkKKxKVZn0',
    imageAlt: 'Spectacular platter of assorted grilled khebabs, sausages, and sides on a rustic wooden board',
    isAvailable: true,
    isPopular: true,
    isSpecial: true,
    prepTimeMinutes: 25,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-sobolo', name: 'Add Chilled Sobolo Drink', price: 5 },
      { id: 'ext-jollof', name: 'Add Jollof Rice Portion', price: 10 }
    ]
  },
  {
    id: 'prod-guinea-fowl',
    name: 'Glazed Guinea Fowl Khebab',
    category: 'chicken',
    description: 'Tender local guinea fowl slow-roasted and brushed with a sticky tamarind and ginger glaze over charcoal coals.',
    basePrice: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJxXdXIpAo3IC20F2I6mmYKU-smv7vY_erxKk--KDn8U5k7SL7QJW8W98vYIz63HXUN70SwiVOqOghV-_n7-C2ABHlEGBncIT1HyHuWyw6sZYwcSirwzy1d2SqTehbrlTQc3d3Ysygf6CKkshkWP770cVAg1rYP7RPBVIKJv-sxQCQE-6woGtMgdJMhrNaDWwrkDM4ASIhqT54wRaNz5PF9S6s2pZdgKkPY6cDDgpZnVpGK5rMUZdl',
    imageAlt: 'Gourmet presentation of glazed grilled guinea fowl khebab on slate board',
    isAvailable: true,
    isPopular: false,
    prepTimeMinutes: 20,
    availableSpiceLevels: ['mild', 'medium', 'hot'],
    availableExtras: [
      { id: 'ext-yam', name: 'Extra Yam Chips', price: 5 }
    ]
  },
  {
    id: 'prod-yam-chips',
    name: 'Crispy Yam Chips',
    category: 'sides',
    description: 'Thick-cut fresh Ghanaian yam, double-fried for extreme golden crunch, served with our house fiery shito sauce.',
    basePrice: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5qbe8XSf8hZfCpEY9XtOt5dZbcAmJnBrxdgAZ2truMhPi1iuvfMGBk2MA5sMu5jAIUnxwfhTAWPkcDy2g3OQj6YvdyNpSs3bJTkcZFrypgazY0K4fOGHKyNe68sDqqmsXi4WXwYiTKN9KJEuyuiYfb8b8XzwINmcRsE99HMGDLcjs6BoQmoc-cblKUxk7TQhFCfw1P4bWGe1pOh8C7NNWeVFNZfn4gAicOdP6OFfGGycZ0Qbv017O',
    imageAlt: 'Golden crispy yam chips with pepper sauce',
    isAvailable: true,
    prepTimeMinutes: 10,
    availableSpiceLevels: ['mild', 'medium', 'hot']
  },
  {
    id: 'prod-sobolo-drink',
    name: 'Chilled Craft Sobolo',
    category: 'drinks',
    description: 'Authentic brewed hibiscus tea infused with crushed ginger, cloves, pineapple essence, and mint leaves. Served ice cold.',
    basePrice: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP-jJKsP-DD2IuV7NAoQPl_LJ0R4HzNHGLK4rOEcuwGT-UNsnkDp3vuaKxOcqWxqq4jese3GSYlZ6e-l-bLZrWO64wwmxnjcgB7DyQbS-KZROpOmgZmk4u6belAKVWTUlPWd1NAUEHBu0hLFNDxq0aQkb9INgLonE4Vht07xFOH5c1ZY1PSTOZwtYJHhZEwEXwTaba2O-dHyOxRJKSBRUqX5gtpgzvTsNfxV-UBjMD_sciuSJP94nv',
    imageAlt: 'Chilled deep red sobolo hibiscus beverage with mint garnish',
    isAvailable: true,
    prepTimeMinutes: 2
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Kwame Mensah',
  phone: '+233 55 123 4567',
  email: 'kwame.m@example.com',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALiXbgGdJ4bNY9EAQpoK0uIptPSKGDD1O3fuvhqqSCuWDn5_xOc97R7nvfZ0AivvKpEWBmpzJhnr4L1iyG_ELnUOSgefJ6yFXaZ2SbXGjduo21rzS8l6cxxX1t2GLfEvQnvXYZEwbvfJR-HaWIL3GpnaALHd-U9f2L7UVqHBJSu42EQ7uVINGlrRiANf3tJOu-Nv_zDuDrVKp4lOGg7D_uUZUtj0MH9nqA4v1UDX4FMEDz7mY_HY4t',
  rewardPoints: 1240,
  branch: 'KNUST, Kumasi'
};

export const INITIAL_BUSINESS_SETTINGS: BusinessSettings = {
  isOpen: true,
  openingTime: '16:00',
  closingTime: '02:00',
  closureMessage: 'The grill is resting. We fire up hot coals daily from 4:00 PM to 2:00 AM.',
  deliveryFee: 5,
  branchName: 'KNUST Campus',
  branchAddress: 'Close to P3 Hostel, KNUST, Kumasi',
  googleMapsUrl: 'https://maps.app.goo.gl/uYhgve5txNbswnwCA',
  isSoundEnabled: true
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-k4821',
    orderNumber: 'KH-4821',
    status: 'PREPARING',
    orderType: 'delivery',
    paymentMethod: 'momo',
    paymentStatus: 'PAID',
    subtotal: 25,
    deliveryFee: 5,
    total: 30,
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
    estimatedDeliveryMinutes: 18,
    customer: {
      name: 'Kwame Mensah',
      phone: '+233 55 123 4567',
      deliveryAddress: 'Room B12, P3 Hostel, KNUST, Kumasi',
      notes: 'Please add extra suya pepper in separate foil.'
    },
    items: [
      {
        id: 'item-1',
        productId: 'prod-chicken-khebab',
        product: INITIAL_PRODUCTS[0],
        quantity: 2,
        unitPrice: 5,
        totalPrice: 10,
        options: {
          spiceLevel: 'hot',
          selectedExtras: [],
          specialInstructions: 'Extra spicy BBQ glaze'
        }
      },
      {
        id: 'item-2',
        productId: 'prod-sausage-skewer',
        product: INITIAL_PRODUCTS[1],
        quantity: 1,
        unitPrice: 10,
        totalPrice: 10,
        options: {
          spiceLevel: 'medium',
          selectedExtras: []
        }
      },
      {
        id: 'item-3',
        productId: 'prod-sobolo-drink',
        product: INITIAL_PRODUCTS[8],
        quantity: 1,
        unitPrice: 5,
        totalPrice: 5,
        options: {
          spiceLevel: 'mild',
          selectedExtras: []
        }
      }
    ],
    statusHistory: [
      { status: 'PENDING', timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(), note: 'Order placed via PWA' },
      { status: 'ACCEPTED', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(), note: 'Order accepted by chef' },
      { status: 'PREPARING', timestamp: new Date(Date.now() - 1000 * 60 * 6).toISOString(), note: 'Sizzling on the charcoal grill' }
    ]
  }
];
