import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '../api/client';
import { getNormalizedOrderShipping } from '../lib/orderShipping';
import type { Order } from '../types';

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) return;
    getOrder(orderId)
      .then(setOrder)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        <p className="mt-4 text-surface-600">Loading order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-surface-600">{error || 'Order not found.'}</p>
        <Link to="/" className="btn-primary mt-6 inline-block rounded-xl px-6 py-3">
          Back to home
        </Link>
      </div>
    );
  }

  const shipping = getNormalizedOrderShipping(order);
  const shippingEmail = shipping?.email;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-in">
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-primary-600">
          <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-surface-900">Order confirmed</h1>
        <p className="mt-2 text-surface-600">
          Thanks for your order. Your order ID is <strong>{order.orderId}</strong>.
        </p>
        <p className="mt-1 text-sm text-surface-500">
          {shippingEmail
            ? <>A confirmation email has been sent to <strong>{shippingEmail}</strong>.</>
            : "We've saved your order details."}
        </p>
        <div className="mt-8 rounded-xl bg-surface-50 p-6 text-left">
          <h2 className="font-semibold text-surface-900">Order summary</h2>
          <ul className="mt-4 space-y-2">
            {order.items?.map((item, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span className="text-surface-600">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-surface-200 pt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>${order.total?.toFixed(2)}</span>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/products" className="btn-primary rounded-xl px-6 py-3">
            Continue shopping
          </Link>
          <Link to="/" className="btn-secondary rounded-xl px-6 py-3">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
