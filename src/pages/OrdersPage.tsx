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
        return 'bg-sky-50 text-sky-700';
      case 'In Transit':
        return 'bg-orange-50 text-orange-700';
      case 'Delivered':
        return 'bg-emerald-50 text-nike-green';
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
        <div className="bg-emerald-50 border border-emerald-500 rounded-xl px-6 py-4.5 mb-7 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={24} className="text-nike-green shrink-0" />
            <div>
              <strong className="block text-base">
                Thank You! Your Nike Order #{newOrderId} is Confirmed.
              </strong>
              <span className="text-sm text-emerald-900">
                We've added your new order to your order history below.
              </span>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-nike-black text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-85 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      )}

      <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Nike Orders</h1>
          <p className="text-nike-gray text-[15px] mt-1">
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
                  ? 'bg-nike-black text-white'
                  : 'bg-nike-light text-nike-black hover:bg-neutral-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 px-6 bg-nike-light rounded-xl">
          <Package size={44} strokeWidth={1.6} className="mx-auto text-nike-black" />
          <h3 className="text-2xl font-bold mt-4 mb-2">No Orders Found</h3>
          <p className="text-nike-gray max-w-md mx-auto mb-6">
            You don't have any orders matching "{statusFilter}". Add shoes to your
            bag and check out at <strong className="text-nike-black">/checkout</strong>.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-nike-black text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:opacity-85 transition-opacity"
            >
              Browse Nike Store
            </Link>
            <Link
              to="/checkout"
              className="inline-flex items-center justify-center border border-neutral-300 text-nike-black font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-nike-black transition-colors"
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
                className="border border-neutral-200 rounded-xl overflow-hidden bg-white"
              >
                {/* Top Gray Header Bar */}
                <div className="bg-nike-light px-6 py-4.5 flex flex-wrap justify-between items-center gap-4 border-b border-neutral-200">
                  <div className="flex flex-wrap gap-7">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-nike-gray">
                        Order Number
                      </span>
                      <strong className="text-sm font-semibold">
                        #{order.id}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-nike-gray">
                        Order Date
                      </span>
                      <strong className="text-sm font-semibold">
                        {order.date}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-nike-gray">
                        Total
                      </span>
                      <strong className="text-sm font-semibold">
                        ${order.total.toFixed(2)}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-nike-gray">
                        Ship To
                      </span>
                      <strong className="text-sm font-semibold">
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
                  <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-4 border-b border-neutral-200">
                    <div>
                      <strong className="text-base">
                        {order.estimatedDelivery}
                      </strong>
                      <div className="text-[13px] text-nike-gray flex flex-wrap gap-4 mt-1">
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
                        stepCount >= 1 ? 'bg-nike-green' : 'bg-neutral-200'
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        stepCount >= 2 ? 'bg-nike-green' : 'bg-neutral-200'
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        stepCount >= 3 ? 'bg-nike-green' : 'bg-neutral-200'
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
                            className="w-21 h-21 object-cover rounded-lg bg-nike-light"
                          />
                          <div>
                            <h3 className="text-base font-semibold">
                              {item.product.name}
                            </h3>
                            <p className="text-[13px] text-nike-gray">
                              Size: {item.size} • Qty: {item.quantity}
                            </p>
                            <p className="text-sm font-semibold mt-1">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="inline-flex items-center gap-2 border border-neutral-300 text-nike-black font-semibold text-[13px] px-4 py-2.5 rounded-full hover:border-nike-black transition-colors"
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
