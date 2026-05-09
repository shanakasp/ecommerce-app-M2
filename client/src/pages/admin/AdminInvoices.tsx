import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminGetOrders } from '../../api/client';
import type { Order } from '../../types';

export default function AdminInvoices() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminGetOrders({ page, limit: 20 })
      .then((res) => {
        setOrders(res.orders);
        setTotal(res.total);
      })
      .catch(() => { setOrders([]); setTotal(0); })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">Invoices</h1>
        <p className="mt-1 text-sm text-surface-500">View and print invoices for orders.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      ) : (
        <div className="rounded-xl border border-surface-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-surface-200">
              <thead className="bg-surface-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Order</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Date</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Total</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {orders.map((order) => (
                  <tr key={order.orderId ?? order._id}>
                    <td className="px-4 py-3 font-medium text-surface-900">{order.orderId}</td>
                    <td className="px-4 py-3 text-surface-600">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}</td>
                    <td className="px-4 py-3 text-right font-medium">${order.total?.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <Link to={`/admin/invoices/${order.orderId}`} className="text-sm font-medium text-primary-600 hover:text-primary-700">View / Print</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {total > 20 && (
            <div className="flex items-center justify-between border-t border-surface-200 px-4 py-3">
              <p className="text-sm text-surface-600">Page {page} of {Math.ceil(total / 20)}</p>
              <div className="flex gap-2">
                <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50">Previous</button>
                <button type="button" disabled={page >= Math.ceil(total / 20)} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50">Next</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
