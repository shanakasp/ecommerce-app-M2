import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminGetOrders, adminUpdateOrderStatus } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import type { Order } from '../../types';

const STATUS_OPTIONS = ['pending', 'paid', 'shipped', 'delivered'] as const;

export default function AdminOrders() {
  const { addToast } = useToast();
  const [data, setData] = useState<{ orders: Order[]; total: number; page: number; pages: number }>({
    orders: [],
    total: 0,
    page: 1,
    pages: 0,
  });
  const [statusFilter, setStatusFilter] = useState('');
  const [orderIdSearch, setOrderIdSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    const params = { page: data.page, limit: 20 } as { page: number; limit: number; status?: string; orderId?: string };
    if (statusFilter) params.status = statusFilter;
    if (orderIdSearch.trim()) params.orderId = orderIdSearch.trim();
    adminGetOrders(params)
      .then(setData)
      .catch(() => setData({ orders: [], total: 0, page: 1, pages: 0 }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [data.page, statusFilter, orderIdSearch]);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdating(orderId);
    try {
      await adminUpdateOrderStatus(orderId, newStatus);
      setData((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.orderId === orderId ? { ...o, status: newStatus } : o
        ),
      }));
      addToast('Order status updated', 'success');
    } catch (e) {
      addToast((e as Error).message, 'error');
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">Orders</h1>
        <p className="mt-1 text-sm text-surface-500">View and update order status.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search by order ID..."
          value={orderIdSearch}
          onChange={(e) => { setOrderIdSearch(e.target.value); setData((d) => ({ ...d, page: 1 })); }}
          className="input max-w-xs py-2 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setData((d) => ({ ...d, page: 1 }));
          }}
          className="input w-40 py-2 text-sm"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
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
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Order</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-600">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {data.orders.map((order) => (
                  <tr key={order.orderId ?? order._id}>
                    <td className="px-4 py-3 font-medium text-surface-900">{order.orderId}</td>
                    <td className="px-4 py-3 text-surface-600">
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-4 py-3 font-medium">${order.total?.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status ?? 'pending'}
                        onChange={(e) => handleStatusChange(order.orderId!, e.target.value)}
                        disabled={updating === order.orderId}
                        className="rounded border border-surface-200 px-2 py-1 text-sm"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/admin/orders/${order.orderId}`}
                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.pages > 1 && (
            <div className="flex items-center justify-between border-t border-surface-200 px-4 py-3">
              <p className="text-sm text-surface-600">Page {data.page} of {data.pages}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={data.page <= 1}
                  onClick={() => setData((d) => ({ ...d, page: d.page - 1 }))}
                  className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={data.page >= data.pages}
                  onClick={() => setData((d) => ({ ...d, page: d.page + 1 }))}
                  className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
