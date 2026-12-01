import aj4RetroOgBredImg from '../assets/home/TopPicksJordan/air-jordan-4-retro-og-"bred".avif';
import j4RetroTdBredImg from '../assets/home/TopPicksJordan/air-jordan-4-retro-td-bred.avif';
import aj3SpaceJamImg from '../assets/home/TopPicksJordan/air-jordan-3-retro-"space-jam".avif';
import aj3SantaImg from '../assets/home/TopPicksJordan/air-jordan-3-retro-"santa".avif';
import aj3NotNiceListImg from '../assets/home/TopPicksJordan/air-jordan-3-retro-"not-nice-list".avif';
import tatum5Img from '../assets/home/TopPicksJordan/tatum-5-by-jayson-tatum.avif';

export interface Product {
  id: string;
  name: string;
  category: "Men's Shoes" | "Women's Shoes" | 'Running' | 'Basketball' | 'Football' | 'Lifestyles';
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

export const TOP_PICKS_JORDAN: Product[] = [
  {
    id: 'air-jordan-4-retro-og-bred',
    name: 'Air Jordan 4 Retro OG "Bred"',
    category: 'Basketball',
    price: 215,
    badge: 'OG Classic',
    colorsCount: 3,
    image: aj4RetroOgBredImg,
    description:
      'Step into an icon. Originally released in 1989, the Air Jordan 4 Retro OG "Bred" pairs rich black nubuck with Fire Red and Cement Grey accents, signature mesh paneling, and visible Air cushioning.',
    sizes: ['US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    colorway: 'Black / Fire Red / Cement Grey / Summit White',
  },
  {
    id: 'jordan-4-retro-td-bred',
    name: 'Jordan 4 Retro TD "Bred"',
    category: 'Football',
    price: 220,
    badge: 'Gridiron Ready',
    colorsCount: 2,
    image: j4RetroTdBredImg,
    description:
      'Bringing hardwood heritage to the gridiron, the Jordan 4 Retro TD "Bred" combines full-grain black leather and molded wings with a high-traction studded plate for explosive cuts on turf.',
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12', 'US 13'],
    colorway: 'Black / University Red / Metallic Silver / White',
  },
  {
    id: 'air-jordan-3-retro-space-jam',
    name: 'Air Jordan 3 Retro "Space Jam"',
    category: 'Lifestyles',
    price: 200,
    badge: 'Just In',
    colorsCount: 4,
    image: aj3SpaceJamImg,
    description:
      'Clean, crisp, and out of this world. The Air Jordan 3 Retro "Space Jam" updates Tinker Hatfield\'s 1988 classic with pearlescent lilac overlays, vibrant contrast lacing, and plush heel Air cushioning.',
    sizes: ['US 6', 'US 6.5', 'US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 10', 'US 11'],
    colorway: 'White / Amethyst Tint / Hyper Royal / Pink Blast',
  },
  {
    id: 'air-jordan-3-retro-santa',
    name: 'Air Jordan 3 Retro "Santa"',
    category: 'Lifestyles',
    price: 210,
    badge: 'Holiday Drop',
    colorsCount: 2,
    image: aj3SantaImg,
    description:
      'Celebrate the season in championship style. The Air Jordan 3 Retro "Santa" dresses the legendary 1988 silhouette in festive premium materials with signature elephant-print detailing and visible Air cushioning.',
    sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    colorway: 'Gym Red / White / Metallic Gold / Black',
  },
  {
    id: 'air-jordan-3-retro-not-nice-list',
    name: 'Air Jordan 3 Retro "Not Nice List"',
    category: 'Lifestyles',
    price: 210,
    badge: 'Limited Edition',
    colorsCount: 2,
    image: aj3NotNiceListImg,
    description:
      'Bold contrast meets Tinker Hatfield\'s iconic design. The Air Jordan 3 Retro "Not Nice List" features dark textured overlays, sharp seasonal accents, and all-day Air-Sole comfort.',
    sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
    colorway: 'Black / Dark Charcoal / Crimson / Sail',
  },
  {
    id: 'tatum-5-by-jayson-tatum',
    name: 'Tatum 5 by Jayson Tatum',
    category: 'Basketball',
    price: 135,
    badge: 'Signature',
    colorsCount: 4,
    image: tatum5Img,
    description:
      'Engineered for Jayson Tatum\'s effortless three-level scoring, the Tatum 5 pairs a lightweight midfoot lockdown strap with sculpted geometric containment and responsive court cushioning.',
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12', 'US 13'],
    colorway: 'Midnight Navy / Bordeaux / Ice Blue / Sail',
  },
];

export const JORDAN_EXTRA_PRODUCTS: Product[] = [
  {
    id: 'air-jordan-1-retro-high',
    name: 'Air Jordan 1 Retro High OG "Bred Toe"',
    category: 'Basketball',
    price: 180,
    badge: 'Bestseller',
    colorsCount: 3,
    image:
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85',
    description:
      'Familiar but always fresh, the iconic Air Jordan 1 is remastered for today\'s sneakerhead culture with premium full-grain leather and classic Varsity Red overlays.',
    sizes: ['US 7.5', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'],
    colorway: 'Black / Varsity Red / Summit White',
  },
  {
    id: 'air-jordan-11-retro-space-jam',
    name: 'Air Jordan 11 Retro "Space Jam"',
    category: 'Basketball',
    price: 230,
    badge: 'Heritage',
    colorsCount: 2,
    image:
      'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=900&q=85',
    description:
      'Tinker Hatfield\'s patent-leather masterpiece delivers championship shine, carbon-fiber stability, and full-length Air cushioning on and off the court.',
    sizes: ['US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    colorway: 'Black / Dark Concord / White',
  },
];

export const ALL_PRODUCTS: Product[] = [
  ...TOP_PICKS_JORDAN,
  ...JORDAN_EXTRA_PRODUCTS,
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return ALL_PRODUCTS.find((p) => p.id === id);
}
