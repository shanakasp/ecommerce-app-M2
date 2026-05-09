import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminGetSalesReport } from '../../api/client';
import type { Order } from '../../types';

export default function AdminReports() {
  const [from, setFrom] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().slice(0, 10);
  });
  const [to, setTo] = useState(() => new Date().toISOString().slice(0, 10));
  const [data, setData] = useState<{ from: string; to: string; totalRevenue: number; orderCount: number; orders: Order[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    adminGetSalesReport({ from, to })
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">Sales report</h1>
        <p className="mt-1 text-sm text-surface-500">Revenue and orders for a date range.</p>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-surface-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-surface-700">From</label>
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="input py-2 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-surface-700">To</label>
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="input py-2 text-sm" />
        </div>
        <button type="button" onClick={load} disabled={loading} className="btn-primary rounded-lg px-4 py-2 text-sm disabled:opacity-50">
          {loading ? 'Loading…' : 'Apply'}
        </button>
      </div>

      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-surface-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-surface-500">Total revenue</p>
              <p className="mt-1 text-2xl font-semibold text-surface-900">${data.totalRevenue.toFixed(2)}</p>
            </div>
            <div className="rounded-xl border border-surface-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-surface-500">Orders</p>
              <p className="mt-1 text-2xl font-semibold text-surface-900">{data.orderCount}</p>
            </div>
          </div>

          <div className="rounded-xl border border-surface-200 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-surface-200 px-5 py-4">
              <h2 className="font-semibold text-surface-900">Orders in range</h2>
              <span className="text-sm text-surface-500">(up to 100)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-surface-200">
                <thead className="bg-surface-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Order</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Date</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Total</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-200 bg-white">
                  {data.orders.map((order) => (
                    <tr key={order.orderId ?? order._id}>
                      <td className="px-4 py-3 text-sm font-medium text-surface-900">{order.orderId}</td>
                      <td className="px-4 py-3 text-sm text-surface-600">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-medium">${order.total?.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right">
                        <Link to={`/admin/orders/${order.orderId}`} className="text-sm font-medium text-primary-600 hover:text-primary-700">View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
