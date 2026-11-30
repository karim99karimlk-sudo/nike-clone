import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Package,
  CheckCircle2,
  Truck,
  ShoppingBag,
  MapPin,
  CreditCard,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import type { Order } from '../data/products';

export function OrdersPage() {
  const { orders, addToCart } = useShop();
  const [searchParams] = useSearchParams();
  const newOrderId = searchParams.get('newOrder');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredOrders = orders.filter((order) =>
    statusFilter === 'All' ? true : order.status === statusFilter
  );

  const getStatusBadgeClasses = (status: Order['status']) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-sky-950/80 text-sky-300 border border-sky-800';
      case 'In Transit':
        return 'bg-orange-950/80 text-orange-300 border border-orange-800';
      case 'Delivered':
        return 'bg-emerald-950/80 text-emerald-300 border border-emerald-800';
    }
  };

  const getStepCount = (status: Order['status']) => {
    if (status === 'Confirmed') return 1;
    if (status === 'In Transit') return 2;
    return 3;
  };

  return (
    <main className="max-w-[1360px] mx-auto px-7 py-10 pb-20">
      {/* Order Placed Confirmation Banner */}
      {newOrderId && (
        <div className="bg-emerald-950/50 border border-emerald-700 rounded-xl px-6 py-4.5 mb-7 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={24} className="text-nike-green shrink-0" />
            <div>
              <strong className="block text-base text-white">
                Thank You! Your Nike Order #{newOrderId} is Confirmed.
              </strong>
              <span className="text-sm text-emerald-300">
                We've added your new order to your order history below.
              </span>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-neutral-200 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      )}

      <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Your Nike Orders</h1>
          <p className="text-neutral-400 text-[15px] mt-1">
            Track current shipments, view order receipts, or buy your favorite
            pairs again.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Confirmed', 'In Transit', 'Delivered'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-4.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                statusFilter === status
                  ? 'bg-white text-[#0a0a0a]'
                  : 'bg-[#1c1c1e] text-neutral-300 border border-neutral-800 hover:bg-neutral-800 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 px-6 bg-[#141416] border border-neutral-800 rounded-xl">
          <Package size={44} strokeWidth={1.6} className="mx-auto text-white" />
          <h3 className="text-2xl font-bold mt-4 mb-2 text-white">No Orders Found</h3>
          <p className="text-neutral-400 max-w-md mx-auto mb-6">
            You don't have any orders matching "{statusFilter}". Add shoes to your
            bag and check out at <strong className="text-white">/checkout</strong>.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-[15px] px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-colors"
            >
              Browse Nike Store
            </Link>
            <Link
              to="/checkout"
              className="inline-flex items-center justify-center border border-neutral-700 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white transition-colors"
            >
              Go to /checkout
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {filteredOrders.map((order) => {
            const stepCount = getStepCount(order.status);
            return (
              <section
                key={order.id}
                className="border border-neutral-800 rounded-xl overflow-hidden bg-[#141416]"
              >
                {/* Top Header Bar */}
                <div className="bg-[#1c1c1e] px-6 py-4.5 flex flex-wrap justify-between items-center gap-4 border-b border-neutral-800">
                  <div className="flex flex-wrap gap-7">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Order Number
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        #{order.id}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Order Date
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        {order.date}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Total
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        ${order.total.toFixed(2)}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Ship To
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        {order.shippingAddress.fullName} (
                        {order.shippingAddress.city})
                      </strong>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold ${getStatusBadgeClasses(
                      order.status
                    )}`}
                  >
                    <Truck size={15} />
                    {order.status}
                  </span>
                </div>

                {/* Order Card Body */}
                <div className="p-6">
                  <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-4 border-b border-neutral-800">
                    <div>
                      <strong className="text-base text-white">
                        {order.estimatedDelivery}
                      </strong>
                      <div className="text-[13px] text-neutral-400 flex flex-wrap gap-4 mt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={14} /> {order.shippingAddress.address},{' '}
                          {order.shippingAddress.city}{' '}
                          {order.shippingAddress.postalCode}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CreditCard size={14} /> {order.paymentMethod}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Shipment Progress Bar */}
                  <div
                    className="grid grid-cols-3 gap-2 my-4 mb-6"
                    aria-label="Delivery progress"
                  >
                    <div
                      className={`h-1.5 rounded-full ${
                        stepCount >= 1 ? 'bg-nike-green' : 'bg-neutral-800'
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        stepCount >= 2 ? 'bg-nike-green' : 'bg-neutral-800'
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        stepCount >= 3 ? 'bg-nike-green' : 'bg-neutral-800'
                      }`}
                    />
                  </div>

                  {/* Line Items */}
                  <div className="flex flex-col gap-4">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.product.id}-${item.size}`}
                        className="flex items-center justify-between gap-4 flex-wrap"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-21 h-21 object-cover rounded-lg bg-[#18181b] border border-neutral-800"
                          />
                          <div>
                            <h3 className="text-base font-semibold text-white">
                              {item.product.name}
                            </h3>
                            <p className="text-[13px] text-neutral-400">
                              Size: {item.size} • Qty: {item.quantity}
                            </p>
                            <p className="text-sm font-semibold mt-1 text-white">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="inline-flex items-center gap-2 border border-neutral-700 text-white font-semibold text-[13px] px-4 py-2.5 rounded-full hover:border-white hover:bg-neutral-800 transition-colors"
                          onClick={() => addToCart(item.product, item.size)}
                        >
                          <ShoppingBag size={14} /> Buy Again
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
}
