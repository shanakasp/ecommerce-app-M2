import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminGetOrder, adminUpdateOrderStatus } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { getNormalizedOrderShipping } from '../../lib/orderShipping';
import type { Order } from '../../types';

const STATUS_OPTIONS = ['pending', 'paid', 'shipped', 'delivered'] as const;

export default function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const { addToast } = useToast();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    adminGetOrder(orderId).then(setOrder).catch(() => setOrder(null)).finally(() => setLoading(false));
  }, [orderId]);

  const handleStatusChange = async (newStatus: string) => {
    if (!orderId) return;
    setUpdating(true);
    try {
      await adminUpdateOrderStatus(orderId, newStatus);
      setOrder((prev) => (prev ? { ...prev, status: newStatus } : null));
      addToast('Order status updated', 'success');
    } catch (e) {
      addToast((e as Error).message, 'error');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-red-700">Order not found.</p>
        <Link to="/admin/orders" className="mt-4 inline-block text-sm font-medium text-primary-700">← Back to orders</Link>
      </div>
    );
  }

  const addr = getNormalizedOrderShipping(order);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Order {order.orderId}</h1>
          <p className="mt-1 text-sm text-surface-500">Placed {order.createdAt ? new Date(order.createdAt).toLocaleString() : '—'}</p>
        </div>
        <select value={order.status ?? 'pending'} onChange={(e) => handleStatusChange(e.target.value)} disabled={updating} className="rounded-lg border border-surface-300 px-3 py-2 text-sm">
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">Items</h2>
          <div className="mt-4 space-y-3">
            {order.items?.map((item, i) => (
              <div key={i} className="flex justify-between border-b border-surface-100 pb-3">
                <div>
                  <p className="font-medium text-surface-900">{item.name}</p>
                  <p className="text-sm text-surface-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium">${((item.price ?? 0) * (item.quantity ?? 0)).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t pt-4 text-sm">
            <span className="text-surface-600">Subtotal</span>
            <span>${order.subtotal?.toFixed(2) ?? '0.00'}</span>
          </div>
          <div className="mt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span>${order.total?.toFixed(2) ?? '0.00'}</span>
          </div>
        </div>
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">Shipping address</h2>
          {addr ? (
            <div className="mt-4 text-sm text-surface-600">
              <p className="font-medium text-surface-900">{addr.fullName}</p>
              {addr.email && <p>{addr.email}</p>}
              <p>{[addr.address, addr.city, addr.postalCode, addr.country].filter(Boolean).join(', ')}</p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-surface-500">No address on file.</p>
          )}
        </div>
      </div>
      <Link to="/admin/orders" className="text-sm font-medium text-primary-700">← Back to orders</Link>
    </div>
  );
}
