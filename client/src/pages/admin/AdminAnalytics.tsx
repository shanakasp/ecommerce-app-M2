import { useEffect, useState } from 'react';
import { adminGetAnalytics } from '../../api/client';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface MonthData {
  _id: { year: number; month: number };
  revenue: number;
  count: number;
}

export default function AdminAnalytics() {
  const [data, setData] = useState<{ byMonth: MonthData[]; totalRevenue: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminGetAnalytics()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  const byMonth = data?.byMonth ?? [];
  const maxRevenue = Math.max(...byMonth.map((m) => m.revenue), 1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">Analytics</h1>
        <p className="mt-1 text-sm text-surface-500">Revenue and order trends over the last 12 months.</p>
      </div>

      <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-surface-900">Total revenue (all time)</h2>
        <p className="mt-1 text-2xl font-bold text-primary-700">
          ${(data?.totalRevenue ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-surface-900">Revenue by month</h2>
        <div className="mt-6 flex items-end gap-2 overflow-x-auto pb-4">
          {byMonth.length === 0 ? (
            <p className="text-sm text-surface-500">No order data yet.</p>
          ) : (
            byMonth.map((m) => {
              const h = Math.max(8, (m.revenue / maxRevenue) * 120);
              return (
                <div key={String(m._id.year) + m._id.month} className="flex min-w-[48px] flex-col items-center">
                  <div className="w-full rounded-t bg-primary-500" style={{ height: h + 'px' }} />
                  <span className="mt-2 text-xs text-surface-500">{MONTHS[(m._id.month ?? 1) - 1]} {String(m._id.year).slice(2)}</span>
                  <span className="text-xs font-medium text-surface-700">${m.revenue.toFixed(0)}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="rounded-xl border border-surface-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-surface-200 px-5 py-4">
          <h2 className="font-semibold text-surface-900">Monthly breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-surface-200">
            <thead className="bg-surface-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Month</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Orders</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white">
              {byMonth.map((m) => (
                <tr key={String(m._id.year) + m._id.month}>
                  <td className="px-4 py-3 text-sm font-medium text-surface-900">{MONTHS[(m._id.month ?? 1) - 1]} {m._id.year}</td>
                  <td className="px-4 py-3 text-right text-sm text-surface-600">{m.count}</td>
                  <td className="px-4 py-3 text-right text-sm font-medium text-surface-900">${m.revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
