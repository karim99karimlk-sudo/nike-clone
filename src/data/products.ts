export interface Product {
  id: string;
  name: string;
  category: "Men's Shoes" | "Women's Shoes" | 'Running' | 'Basketball' | 'Lifestyles';
  price: number;
  originalPrice?: number;
  badge?: string;
  colorsCount: number;
  image: string;
  description: string;
  sizes: string[];
  colorway: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  estimatedDelivery: string;
  status: 'Confirmed' | 'In Transit' | 'Delivered';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nike-air-max-dn',
    name: 'Nike Air Max Dn',
    category: 'Lifestyles',
    price: 160,
    badge: 'Just In',
    colorsCount: 5,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Say hello to the next generation of Air technology. The Air Max Dn features our Dynamic Air unit system of dual-pressure tubes, creating a reactive sensation with every step.',
    sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
    colorway: 'University Red / Black / White',
  },
  {
    id: 'air-jordan-1-retro-high',
    name: 'Air Jordan 1 Retro High OG',
    category: 'Basketball',
    price: 180,
    badge: 'Bestseller',
    colorsCount: 3,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80',
    description: 'Familiar but always fresh, the iconic Air Jordan 1 is remastered for today\'s sneakerhead culture with premium leather, comfortable cushioning, and classic design details.',
    sizes: ['US 7.5', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'],
    colorway: 'Black / Varsity Red / Summit White',
  },
  {
    id: 'nike-dunk-low-retro',
    name: 'Nike Dunk Low Retro',
    category: "Men's Shoes",
    price: 115,
    badge: 'Bestseller',
    colorsCount: 6,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
    description: 'Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and original team colors.',
    sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    colorway: 'White / Pastel Multi / Sail',
  },
  {
    id: 'nike-pegasus-41',
    name: 'Nike Air Zoom Pegasus 41',
    category: 'Running',
    price: 140,
    badge: 'Trending',
    colorsCount: 8,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80',
    description: 'Responsive cushioning in the Pegasus provides an energized ride for everyday road running. Experience lighter-weight energy return with dual Air Zoom units and a ReactX foam midsole.',
    sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    colorway: 'Pure Platinum / Volt / Black',
  },
  {
    id: 'nike-air-force-1-07',
    name: "Nike Air Force 1 '07",
    category: "Men's Shoes",
    price: 115,
    badge: 'Iconic',
    colorsCount: 4,
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
    description: "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best: durably stitched overlays, clean finishes and the perfect amount of flash.",
    sizes: ['US 7', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
    colorway: 'Triple White / Metallic Silver',
  },
  {
    id: 'nike-vapormax-plus',
    name: 'Nike Air VaporMax Plus',
    category: "Women's Shoes",
    price: 210,
    originalPrice: 235,
    badge: 'Promo',
    colorsCount: 4,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80',
    description: 'The Nike Air VaporMax Plus looks to the past and propels you into the future. Nodding to the 1998 Air Max Plus with its floating cage, padded upper and heel logo, it adds revolutionary VaporMax Air technology.',
    sizes: ['US 6', 'US 6.5', 'US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9'],
    colorway: 'Sunset Pulse / Pink Blast / White',
  },
  {
    id: 'nike-zoomx-vaporfly-next-3',
    name: 'Nike Vaporfly 3 Electric',
    category: 'Running',
    price: 260,
    badge: 'Just In',
    colorsCount: 2,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80',
    description: 'Catch them if you can. Giving you race-day speed to conquer any distance, the Nike Vaporfly 3 is made for the chasers, the racers and the elevated pacers who can\'t turn down the thrill of the pursuit.',
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'],
    colorway: 'Total Orange / Bright Crimson / Black',
  },
  {
    id: 'nike-lebron-xxi',
    name: 'LeBron XXI "Akoya"',
    category: 'Basketball',
    price: 200,
    originalPrice: 225,
    badge: 'Member Access',
    colorsCount: 3,
    image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=900&q=80',
    description: 'The LeBron XXI has a cabling system that works with Zoom Air cushioning and a light, low-to-the-ground design, giving you agile fluidity and explosiveness without excess weight.',
    sizes: ['US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12', 'US 13'],
    colorway: 'Light Bone / Campfire Orange / Celestine Blue',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'NK-849201',
    date: 'Nov 24, 2026',
    estimatedDelivery: 'Delivered on Nov 27, 2026',
    status: 'Delivered',
    items: [
      {
        product: PRODUCTS[1], // Air Jordan 1 Retro High OG
        size: 'US 10',
        quantity: 1,
      },
      {
        product: PRODUCTS[4], // Nike Air Force 1 '07
        size: 'US 10',
        quantity: 1,
      },
    ],
    subtotal: 295,
    shipping: 0,
    tax: 23.6,
    total: 318.6,
    shippingAddress: {
      fullName: 'Alex Mercer',
      email: 'alex.mercer@university.edu',
      address: '742 Evergreen Terrace, Apt 4B',
      city: 'Portland, OR',
      postalCode: '97205',
      country: 'United States',
    },
    paymentMethod: 'Visa ending in 4242',
  },
];
