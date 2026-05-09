import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../../api/client';
import type { PaginatedOrders } from '../../types';

export default function OrderHistory() {
  const [data, setData] = useState<PaginatedOrders>({ orders: [], page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders(1)
      .then(setData)
      .catch(() => setData({ orders: [], page: 1, pages: 0 }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="card p-8">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  if (data.orders.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-surface-600">You haven&apos;t placed any orders yet.</p>
        <Link to="/products" className="btn-primary mt-4 inline-block rounded-xl px-5 py-2.5">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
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
              <tr key={order._id ?? order.orderId}>
                <td className="px-4 py-3 font-medium text-surface-900">{order.orderId}</td>
                <td className="px-4 py-3 text-surface-600">
                  {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                </td>
                <td className="px-4 py-3 font-medium">${order.total?.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-surface-100 px-2.5 py-0.5 text-xs font-medium capitalize">
                    {order.status ?? '—'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link to={`/order/${order.orderId}`} className="text-sm font-medium text-primary-600 hover:text-primary-700">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
