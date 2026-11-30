import { Link } from 'react-router-dom';

export function MemberBanner() {
  return (
    <section className="bg-nike-light rounded-xl p-9 sm:p-12 mb-16 flex flex-wrap items-center justify-between gap-6">
      <div>
        <h3 className="font-display text-4xl uppercase leading-tight mb-2">
          BECOME A NIKE MEMBER
        </h3>
        <p className="text-nike-gray max-w-xl">
          Sign up for free. Join the community to get fast checkout on{' '}
          <strong className="text-nike-black">/checkout</strong> and real-time
          package tracking on <strong className="text-nike-black">/orders</strong>.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/checkout"
          className="inline-flex items-center justify-center bg-nike-black text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:opacity-85 transition-opacity"
        >
          Go to /checkout
        </Link>
        <Link
          to="/orders"
          className="inline-flex items-center justify-center border border-neutral-300 text-nike-black font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-nike-black transition-colors"
        >
          Go to /orders
        </Link>
      </div>
    </section>
  );
}
