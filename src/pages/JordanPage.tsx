import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Flame } from 'lucide-react';
import { type Product } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './home/ProductCard';

export const JORDAN_PRODUCTS: Product[] = [
  {
    id: 'air-jordan-1-retro-high',
    name: 'Air Jordan 1 Retro High OG "Bred Toe"',
    category: 'Basketball',
    price: 180,
    badge: 'OG Classic',
    colorsCount: 3,
    image:
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80',
    description:
      'Familiar but always fresh, the iconic Air Jordan 1 is remastered for today\'s sneakerhead culture with premium full-grain leather and classic Varsity Red overlays.',
    sizes: ['US 7.5', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'],
    colorway: 'Black / Varsity Red / Summit White',
  },
  {
    id: 'air-jordan-4-retro-thunder',
    name: 'Air Jordan 4 Retro "Bred Reimagined"',
    category: 'Basketball',
    price: 215,
    badge: 'SNKRS Exclusive',
    colorsCount: 2,
    image:
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=900&q=80',
    description:
      'Originally released in 1989, the Air Jordan 4 returns with supple tumbled leather, signature mesh quarter panels, and visible Air-Sole cushioning.',
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
    colorway: 'Black / Fire Red / Cement Grey',
  },
  {
    id: 'air-jordan-11-gratitude',
    name: 'Air Jordan 11 Retro "Space Jam"',
    category: 'Basketball',
    price: 230,
    badge: 'Bestseller',
    colorsCount: 2,
    image:
      'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=900&q=80',
    description:
      'Tinker Hatfield\'s patent-leather masterpiece delivers championship shine, carbon-fiber stability, and full-length Air cushioning on and off the court.',
    sizes: ['US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    colorway: 'Black / Concord / White',
  },
  {
    id: 'air-jordan-3-white-cement',
    name: 'Air Jordan 3 Retro "Black Cement"',
    category: 'Lifestyles',
    price: 200,
    badge: 'Heritage',
    colorsCount: 4,
    image:
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80',
    description:
      'The first Jordan silhouette to feature the iconic Jumpman logo and elephant-print overlays returns in true-to-1988 form.',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 10.5', 'US 11', 'US 13'],
    colorway: 'Black / Fire Red / Cement Grey / Sail',
  },
  {
    id: 'jordan-luka-3-midnight',
    name: 'Jordan Luka 3 "Midnight Racer"',
    category: 'Basketball',
    price: 130,
    badge: 'Court Ready',
    colorsCount: 5,
    image:
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=900&q=80',
    description:
      'Built for Luka Dončić\'s step-back separation, featuring full-length Cushlon 3.0 foam and a high-speed IsoPlate frame.',
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
    colorway: 'Anthracite / Hyper Jade / Crimson',
  },
  {
    id: 'air-jordan-1-low-travis',
    name: 'Air Jordan 1 Low OG "Shadow"',
    category: 'Lifestyles',
    price: 140,
    originalPrice: 160,
    badge: 'Trending',
    colorsCount: 4,
    image:
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80',
    description:
      'Low-profile versatility meets 1985 heritage with premium leather overlays, Wings heel stamping, and encapsulated Air cushioning.',
    sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 10', 'US 11'],
    colorway: 'Black / Medium Grey / White',
  },
];

const JORDAN_FILTERS = ['All', 'Retro Icons', 'Court Performance', 'Streetwear'];

export function JordanPage() {
  const { addToCart, searchQuery } = useShop();
  const [activeFilter, setActiveFilter] = useState('All');

  const featuredJordan = JORDAN_PRODUCTS[0];

  const filteredJordans = JORDAN_PRODUCTS.filter((item) => {
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.colorway.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'Retro Icons') {
      return item.name.includes('Retro');
    }
    if (activeFilter === 'Court Performance') {
      return item.category === 'Basketball';
    }
    if (activeFilter === 'Streetwear') {
      return item.category === 'Lifestyles' || item.name.includes('Low');
    }
    return true;
  });

  return (
    <main className="max-w-[1360px] mx-auto px-7 pb-16">
      {/* Jordan Brand Sub-Header */}
      <div className="py-6 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            className="w-9 h-9 text-[#e11d48]"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M13.182 3.733c-.012-.039-.012-.039-.012-.072a.966.966 0 01.922-1.007.97.97 0 011.007.922.964.964 0 01-.917 1.007c-.027.004-.062 0-.101 0-.016.004-.04.004-.056.022-.056.084.14.073-.005.44 0 0 0 .038-.012.077-.012.14-.08.562-.096.793.029.04.04.05.029.13a6.003 6.003 0 01-.09.534c-.04.14-.096.174-.147.202-.073.298-.095.545-.281.905-.022.276-.045.35-.106.484-.017.4.01.46-.281 1.101-.08.3-.017.507.05.821.068.321.276.461.298.793.05.771.017 1.305-.163 1.907l.135.348c.18.084.618.326.36.675.343.19.865.394 1.28.781.176.147.35.315.513.5.316.057.276.08.506.231.675.438 1.749 1.304 2.373 1.906.112.067.147.112.236.163.01.023.017.034.01.04-.026.072-.026.072-.06.14.039.04.095.073.134.107.04.005.04-.006.096-.017.079.073.18.135.214.135.106-.022.084-.005.185-.1.029-.035.084 0 .084 0 .04-.04.113-.119.214-.176.079-.045.23-.045.23-.045.052.006.04.051.029.073-.057.023-.18.057-.247.108-.152.14-.276.353-.276.353.299-.033.484.045.719.023.136-.005.237.006.377-.09 0 0 .14-.096.265-.14.118-.05.23-.017.33.062.069.084.119.084 0 .196-.044.045-.1.096-.18.17-.133.123-.313.291-.5.432a3.11 3.11 0 01-.527.315c-.338.23-.26.174-.523.394-.03.022-.124.078-.163.106-.107.062-.135.006-.197-.118 0 0-.028-.045-.08-.14-.05-.107-.09-.23-.072-.23-.062-.007-.331-.344-.331-.41-.063-.013-.304-.26-.31-.31l-.214-.18c-.253.044-.31-.113-.961-.608-.08-.006-.197-.05-.36-.174-.298-.253-1.007-.815-1.124-.883-.13-.067-.281-.134-.383-.214-.146-.022-.218-.05-.298-.067-.08-.022-.14-.057-.326-.079-.303-.045-.618-.18-.911-.337-.14-.073-.264-.107-.382-.169-.27-.124-.506-.236-.686-.28a2.148 2.148 0 01-.568-.226c-.061-.034-.095-.06-.134-.073-.09-.022-.153.006-.192.022-.23.108-.438.203-.636.31-.18.09-.348.186-.528.286a7.971 7.971 0 01-.534.254s-.534.253-.832.348c-.26.197-.787.546-1.107.715-.158.073-.467.252-.608.292-.08.061-.371.258-.596.421-.18.124-.31.231-.31.231-.106.084-.101.13-.28.045a1.491 1.491 0 00-.13.096c-.14.095-.146.073-.202.067-.101.08-.113.04-.197.13-.061.084 0 .061-.118.106-.028.006-.04.04-.057.056-.094.073-.1.293-.325.304-.135.09-.107.203-.197.191 0 .102-.18.23-.214.23-.292.096-.304-.118-.646.035-.045.016-.113.072-.197.084-.152.022-.332-.006-.444-.102a1.93 1.93 0 01-.326-.398c-.051-.13-.017-.208.163-.332.073-.045.084-.079.208-.084.06-.024.045.01.15-.024.064-.016.064-.005.193-.005.028-.017.067-.022.124-.045.1-.034.196-.062.196-.062s.028-.023.124-.01c.078-.035.169-.08.214-.097-.012-.124.005-.124.06-.174.08-.062.09-.05.148-.01.022-.007.039-.013.027-.035-.01-.073-.061-.107-.045-.247-.022-.057-.061-.129-.05-.174.01-.045.028-.069.056-.079.029-.012.045.006.057.022.028.034.05.135.05.135.006.118.04.26.152.18.067-.062.084-.242.214-.203l.096.085c.084-.073.084-.073.14-.107 0 0-.08-.073-.012-.135.045-.039.108-.067.208-.175.276-.292.422-.42.714-.657a6.811 6.811 0 011.699-.939c.146-.174.28-.286.585-.304.377-.606 1.085-1.136 1.248-1.22.134-.23.19-.208.365-.247.135-.107.175-.107.23-.214.063-.23-.112-.86.383-.877.112-.146.078-.112.196-.248a2.19 2.19 0 01-.118-.5c-.005-.016-.196-.157-.13-.332a2.33 2.33 0 01-.268-.432.202.202 0 01-.063-.012c-.022-.005-.055-.005-.09-.005-.078.196-.163.208-.303.253-.26.512-.35.731-1.046 1.142-.28.298-.382.64-.382.634a.46.46 0 00-.012.321c-.045.107-.027.124-.027.124.01.045.056.106.106.112.079.023.169.023.158.118-.011.113-.163.09-.237.073-.275-.05-.185-.23-.365-.174-.141.085-.196.348-.416.31-.028-.023-.017-.074.006-.119.028-.06.084-.118.056-.14-.146.04-.433.123-.433.123-.135.04-.281-.039-.147-.124.063-.022.153-.05.265-.118 0 0 .062-.072-.057-.039a1.144 1.144 0 01-.416.045s-.257-.039-.292-.056c-.028-.022-.061-.107.017-.1a2.71 2.71 0 00.563-.068c.095-.035.28-.14.382-.186 0 0 .113-.157.18-.19.107-.114.19-.18.28-.299.09-.18.192-.46.5-.906a4.16 4.16 0 01.535-.646s.062-.338.343-.573c.063-.14.157-.31.259-.462a1.7 1.7 0 00.106-.168c.09-.13.186-.377.518-.41 0 0 .147-.102.197-.175.084-.073.074-.186.14-.259-.106-.106-.365-.309-.382-.573a.85.85 0 01.265-.692c.196-.185.398-.275.646-.258.309.055.366.157.455.258.09.101.13.04.163.146.259.073.248.045.237.236.045.057.106.108.1.214.085-.175.108-.208.344-.399.062-.157.1-.315.15-.478.052-.146.114-.298.154-.41-.04-.326.06-.377.196-.664-.022-.039-.016-.05-.006-.112.057-.192.136-.433.186-.596 0 0 .017-.063.085-.063.06-.202.157-.579.179-.663.062-.208.029-.287-.01-.41-.012-.04-.006-.09-.03-.136a5.483 5.483 0 01-.19-.41c-.028-.073-.08-.354-.08-.354-.004-.062-.004-.09-.004-.09z"
              clipRule="evenodd"
            />
          </svg>
          <span className="font-display text-2xl tracking-wider uppercase text-white">
            JORDAN BRAND
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {JORDAN_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                activeFilter === filter
                  ? 'bg-[#e11d48] text-white'
                  : 'bg-[#18181b] text-neutral-300 border border-neutral-800 hover:border-neutral-600 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Jordan Hero Showcase */}
      <section className="my-8 mb-14">
        <div className="group relative rounded-2xl overflow-hidden bg-linear-to-br from-[#1a0508] via-[#121215] to-[#0a0a0a] border border-rose-950/70 text-white grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px]">
          <div className="lg:col-span-7 p-8 sm:p-14 z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-[#e11d48] text-white px-3 py-1 rounded-full mb-4">
              <Flame size={14} /> Flight Heritage • Since 1985
            </span>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] uppercase tracking-tight mb-5">
              AIR JORDAN 1
              <br />
              <span className="text-[#e11d48]">RETRO HIGH OG</span>
            </h1>
            <p className="text-base text-neutral-300 max-w-lg mb-8">
              Defy gravity in the silhouette that started a revolution. Crafted
              with Varsity Red full-grain leather, Wings collar stamping, and
              court-tested Air cushioning.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart(featuredJordan, 'US 10')}
                className="inline-flex items-center justify-center gap-2 bg-[#e11d48] text-white font-semibold text-[15px] px-7 py-3.5 rounded-full hover:bg-rose-500 transition-colors"
              >
                <ShoppingBag size={18} /> Add AJ1 High ($180)
              </button>
              <Link
                to="/checkout"
                className="inline-flex items-center justify-center gap-2 border border-neutral-700 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white hover:bg-white/5 transition-colors"
              >
                Go to Bag <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center p-6 lg:p-8">
            <img
              src={featuredJordan.image}
              alt={featuredJordan.name}
              className="w-full max-w-[470px] h-[350px] object-cover rounded-xl -rotate-6 group-hover:-rotate-2 group-hover:scale-105 transition-transform duration-300 shadow-[0_25px_70px_rgba(225,29,72,0.25)]"
            />
          </div>
        </div>
      </section>

      {/* Jordan Collection Grid */}
      <section>
        <div className="flex flex-wrap justify-between items-end gap-4 mb-7">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              {activeFilter === 'All'
                ? 'Air Jordan Footwear Collection'
                : `Jordan • ${activeFilter}`}
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Showing {filteredJordans.length} iconic Jumpman releases
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {filteredJordans.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default JordanPage;
