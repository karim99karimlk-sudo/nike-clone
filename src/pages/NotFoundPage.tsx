import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-7 py-24 flex items-center justify-center">
      <div className="text-center max-w-lg bg-[#141416] border border-neutral-800 rounded-2xl p-10 sm:p-14">
        <Compass size={44} strokeWidth={1.5} className="mx-auto text-neutral-400 mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-nike-orange mb-2">
          Error 404
        </p>
        <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-tight text-white mb-3">
          PAGE NOT FOUND
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 mb-8">
          We couldn&apos;t find the page you&apos;re looking for. Jump back to
          the storefront or check out our latest Jordan drops.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-semibold text-sm px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <Link
            to="/jordan"
            className="inline-flex items-center justify-center border border-neutral-700 text-white font-semibold text-sm px-6 py-3 rounded-full hover:border-white transition-colors"
          >
            Shop Jordan
          </Link>
        </div>
      </div>
    </main>
  );
}
