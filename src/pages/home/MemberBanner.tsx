import { Link } from 'react-router-dom';

export function MemberBanner() {
  return (
    <section className="bg-[#141416] border border-neutral-800 rounded-xl p-9 sm:p-12 mb-16 flex flex-wrap items-center justify-between gap-6">
      <div>
        <h3 className="font-display text-4xl uppercase leading-tight mb-2 text-white">
          BECOME A NIKE MEMBER
        </h3>
        <p className="text-neutral-400 max-w-xl">
          Sign up for free. Join the community to get fast checkout on{' '}
          <strong className="text-white">/checkout</strong> and real-time
          package tracking on <strong className="text-white">/orders</strong>.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/checkout"
          className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-[15px] px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-colors"
        >
          Go to /checkout
        </Link>
        <Link
          to="/orders"
          className="inline-flex items-center justify-center border border-neutral-700 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white transition-colors"
        >
          Go to /orders
        </Link>
      </div>
    </section>
  );
}
