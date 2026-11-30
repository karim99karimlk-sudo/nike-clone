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

  const getStatusClass = (status: Order['status']) => {
    switch (status) {
      case 'Confirmed':
        return 'confirmed';
      case 'In Transit':
        return 'in-transit';
      case 'Delivered':
        return 'delivered';
    }
  };

  const getStepCount = (status: Order['status']) => {
    if (status === 'Confirmed') return 1;
    if (status === 'In Transit') return 2;
    return 3;
  };

  return (
    <main className="container page-wrapper">
      {/* Order Placed Confirmation Banner */}
      {newOrderId && (
        <div
          style={{
            backgroundColor: '#ecfdf5',
            border: '1px solid #10b981',
            borderRadius: '12px',
            padding: '18px 24px',
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CheckCircle2 size={24} color="#007d48" />
            <div>
              <strong style={{ display: 'block', fontSize: '16px' }}>
                Thank You! Your Nike Order #{newOrderId} is Confirmed.
              </strong>
              <span style={{ fontSize: '14px', color: '#065f46' }}>
                We've added your new order to your order history below.
              </span>
            </div>
          </div>
          <Link to="/" className="btn-primary" style={{ padding: '10px 20px' }}>
            Continue Shopping
          </Link>
        </div>
      )}

      <div className="orders-filter-bar">
        <div>
          <h1 className="page-title">Your Nike Orders</h1>
          <p className="page-subtitle">
            Track current shipments, view order receipts, or buy your favorite
            pairs again.
          </p>
        </div>

        <div className="category-pills">
          {['All', 'Confirmed', 'In Transit', 'Delivered'].map((status) => (
            <button
              key={status}
              type="button"
              className={`category-pill ${
                statusFilter === status ? 'active' : ''
              }`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-state">
          <Package size={44} strokeWidth={1.6} />
          <h3>No Orders Found</h3>
          <p>
            You don't have any orders matching "{statusFilter}". Add shoes to your
            bag and check out at <strong>/checkout</strong>.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/" className="btn-primary">
              Browse Nike Store
            </Link>
            <Link to="/checkout" className="btn-outline-dark">
              Go to /checkout
            </Link>
          </div>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map((order) => {
            const stepCount = getStepCount(order.status);
            return (
              <section key={order.id} className="order-card">
                {/* Top Gray Header Bar */}
                <div className="order-card-header">
                  <div className="order-header-meta">
                    <div className="order-meta-block">
                      <span>Order Number</span>
                      <strong>#{order.id}</strong>
                    </div>
                    <div className="order-meta-block">
                      <span>Order Date</span>
                      <strong>{order.date}</strong>
                    </div>
                    <div className="order-meta-block">
                      <span>Total</span>
                      <strong>${order.total.toFixed(2)}</strong>
                    </div>
                    <div className="order-meta-block">
                      <span>Ship To</span>
                      <strong>
                        {order.shippingAddress.fullName} ({order.shippingAddress.city})
                      </strong>
                    </div>
                  </div>

                  <span className={`status-pill ${getStatusClass(order.status)}`}>
                    <Truck size={15} />
                    {order.status}
                  </span>
                </div>

                {/* Order Card Body */}
                <div className="order-card-body">
                  <div className="order-delivery-banner">
                    <div>
                      <strong style={{ fontSize: '16px' }}>
                        {order.estimatedDelivery}
                      </strong>
                      <div
                        style={{
                          fontSize: '13px',
                          color: '#707072',
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '16px',
                          marginTop: '4px',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={14} /> {order.shippingAddress.address},{' '}
                          {order.shippingAddress.city}{' '}
                          {order.shippingAddress.postalCode}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <CreditCard size={14} /> {order.paymentMethod}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Shipment Progress Bar */}
                  <div className="order-progress-track" aria-label="Delivery progress">
                    <div className={`progress-step ${stepCount >= 1 ? 'filled' : ''}`} />
                    <div className={`progress-step ${stepCount >= 2 ? 'filled' : ''}`} />
                    <div className={`progress-step ${stepCount >= 3 ? 'filled' : ''}`} />
                  </div>

                  {/* Line Items */}
                  <div className="order-items-grid">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.product.id}-${item.size}`}
                        className="order-item-row"
                      >
                        <div className="order-item-left">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                          />
                          <div>
                            <h3 style={{ fontSize: '16px', fontWeight: 600 }}>
                              {item.product.name}
                            </h3>
                            <p style={{ fontSize: '13px', color: '#707072' }}>
                              Size: {item.size} • Qty: {item.quantity}
                            </p>
                            <p style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn-outline-dark"
                            style={{ padding: '9px 16px', fontSize: '13px' }}
                            onClick={() => addToCart(item.product, item.size)}
                          >
                            <ShoppingBag size={14} /> Buy Again
                          </button>
                        </div>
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
