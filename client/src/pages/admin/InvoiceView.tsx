import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminGetOrder } from '../../api/client';
import { getNormalizedOrderShipping } from '../../lib/orderShipping';
import type { Order } from '../../types';

export default function InvoiceView() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    adminGetOrder(orderId).then(setOrder).catch(() => setOrder(null)).finally(() => setLoading(false));
  }, [orderId]);

  const handlePrint = () => window.print();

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
        <Link to="/admin/invoices" className="mt-4 inline-block text-sm font-medium text-primary-700">Back to invoices</Link>
      </div>
    );
  }

  const addr = getNormalizedOrderShipping(order);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link to="/admin/invoices" className="text-sm font-medium text-primary-700">← Back to invoices</Link>
        <button type="button" onClick={handlePrint} className="btn-primary rounded-lg px-4 py-2 text-sm">
          Print invoice
        </button>
      </div>
      <div className="rounded-xl border border-surface-200 bg-white p-8 shadow-sm print:border-0 print:shadow-none">
        <div className="mb-8 flex justify-between border-b border-surface-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-surface-900">INVOICE</h1>
            <p className="mt-1 text-sm text-surface-500">Order {order.orderId}</p>
            <p className="text-sm text-surface-500">{order.createdAt ? new Date(order.createdAt).toLocaleString() : ''}</p>
          </div>
        </div>
        <div className="mb-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase text-surface-500">Bill to</h3>
            {addr && (
              <p className="mt-2 text-surface-900">
                {addr.fullName}
                <br />
                {addr.email ? <>{addr.email}<br /></> : null}
                {[addr.address, addr.city, addr.postalCode, addr.country].filter(Boolean).join(', ')}
              </p>
            )}
          </div>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-surface-200">
              <th className="py-3 text-left text-xs font-semibold uppercase text-surface-500">Item</th>
              <th className="py-3 text-right text-xs font-semibold uppercase text-surface-500">Qty</th>
              <th className="py-3 text-right text-xs font-semibold uppercase text-surface-500">Price</th>
              <th className="py-3 text-right text-xs font-semibold uppercase text-surface-500">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((item, i) => (
              <tr key={i} className="border-b border-surface-100">
                <td className="py-3 text-surface-900">{item.name}</td>
                <td className="py-3 text-right text-surface-600">{item.quantity}</td>
                <td className="py-3 text-right text-surface-600">${Number(item.price).toFixed(2)}</td>
                <td className="py-3 text-right font-medium">${((item.price ?? 0) * (item.quantity ?? 0)).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex justify-end">
          <div className="w-48 space-y-1 text-right">
            <div className="flex justify-between text-sm"><span className="text-surface-500">Subtotal</span><span>${order.subtotal?.toFixed(2) ?? '0.00'}</span></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>${order.total?.toFixed(2) ?? '0.00'}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
