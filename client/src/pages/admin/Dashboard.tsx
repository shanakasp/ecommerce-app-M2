import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminGetStats } from '../../api/client';
import { entityId } from '../../lib/entityId';
import type { Order } from '../../types';

interface Stats {
  usersCount: number;
  productsCount: number;
  ordersCount: number;
  recentOrders: Order[];
  totalRevenue: number;
  ordersToday: number;
  ordersThisWeek: number;
  lowStockCount: number;
  lowStockProducts: Array<{ id: string; _id?: string; name: string; slug: string }>;
  ordersByStatus?: Record<string, number>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminGetStats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  const ordersByStatus = stats?.ordersByStatus ?? { pending: 0, paid: 0, shipped: 0, delivered: 0 };
  const avgOrderValue = (stats?.ordersCount ?? 0) > 0
    ? (stats!.totalRevenue / stats!.ordersCount).toFixed(2)
    : '0.00';

  const cards = [
    { label: 'Total revenue', value: `$${(stats?.totalRevenue ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, link: '/admin/orders', color: 'primary' },
    { label: 'Orders', value: String(stats?.ordersCount ?? 0), link: '/admin/orders', sub: `+${stats?.ordersThisWeek ?? 0} this week`, color: 'surface' },
    { label: 'Customers', value: String(stats?.usersCount ?? 0), link: '/admin/users', color: 'surface' },
    { label: 'Products', value: String(stats?.productsCount ?? 0), link: '/admin/products', sub: stats?.lowStockCount ? `${stats.lowStockCount} out of stock` : undefined, color: 'surface' },
  ];

  const quickActions = [
    { label: 'Add product', path: '/admin/products/new', icon: 'plus' },
    { label: 'View orders', path: '/admin/orders', icon: 'orders' },
    { label: 'Content pages', path: '/admin/content', icon: 'doc' },
  ];

  const activityItems: { text: string; time: string }[] = [
    { text: 'Dashboard loaded', time: 'Just now' },
    ...(stats?.recentOrders?.length ? [{ text: `Order ${stats.recentOrders[0]?.orderId} placed`, time: 'Recent' }] : []),
  ];

  return (
    <div className="space-y-8">
      {/* Welcome & date */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-surface-900 sm:text-3xl">Dashboard</h1>
          <p className="mt-1.5 text-sm text-surface-500 font-medium">
            Welcome back. Here’s what’s happening with your store — {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.
          </p>
        </div>
      </div>

      {/* Main KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <Link
            key={card.label}
            to={card.link}
            className={`admin-stat-card animate-slide-up ${card.color === 'primary' ? 'admin-stat-card-primary' : ''}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-surface-500">{card.label}</p>
            <p className={`mt-2 text-2xl font-bold ${card.color === 'primary' ? 'text-primary-700' : 'text-surface-900'}`}>{card.value}</p>
            {card.sub && <p className="mt-1.5 text-xs font-medium text-surface-500">{card.sub}</p>}
          </Link>
        ))}
      </div>

      {/* Second row: avg order value + order status breakdown */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="admin-stat-card">
          <p className="text-sm font-semibold uppercase tracking-wider text-surface-500">Average order value</p>
          <p className="mt-2 text-xl font-bold text-surface-900">${avgOrderValue}</p>
        </div>
        <div className="admin-stat-card lg:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-surface-500 mb-3">Orders by status</p>
          <div className="flex flex-wrap gap-4">
            {['pending', 'paid', 'shipped', 'delivered'].map((status) => (
              <div key={status} className="flex items-center gap-2 rounded-xl bg-surface-50/80 px-4 py-2 border border-surface-200/80">
                <span className="inline-flex rounded-full bg-surface-200/80 px-3 py-1 text-xs font-semibold capitalize text-surface-700">{status}</span>
                <span className="text-sm font-bold text-surface-900">{ordersByStatus[status] ?? 0}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="admin-stat-card">
        <h2 className="font-display font-semibold text-surface-900">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {quickActions.map((a) => (
            <Link
              key={a.path}
              to={a.path}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-surface-200 bg-surface-50 px-5 py-2.5 text-sm font-semibold text-surface-700 transition-all duration-200 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-800 hover:shadow-md"
            >
              {a.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent orders */}
        <div className="admin-stat-card lg:col-span-2 overflow-hidden">
          <div className="flex items-center justify-between border-b border-surface-200/80 px-5 py-4 bg-surface-50/50">
            <h2 className="font-display font-semibold text-surface-900">Recent orders</h2>
            <Link to="/admin/orders" className="text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors duration-200">View all</Link>
          </div>
          <div className="overflow-x-auto">
            {!stats?.recentOrders?.length ? (
              <p className="p-6 text-sm text-surface-500 font-medium">No orders yet.</p>
            ) : (
              <table className="min-w-full divide-y divide-surface-200/80">
                <thead className="bg-surface-50/80">
                  <tr>
                    <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-surface-500">Order</th>
                    <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-surface-500">Total</th>
                    <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-surface-500">Status</th>
                    <th className="px-5 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-surface-500">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-200/80 bg-white">
                  {stats.recentOrders.slice(0, 5).map((order) => (
                    <tr key={order.orderId ?? order._id} className="transition-colors duration-150 hover:bg-primary-50/30">
                      <td className="whitespace-nowrap px-5 py-3.5 text-sm font-semibold text-surface-900">{order.orderId}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-sm text-surface-600 font-medium">${order.total?.toFixed(2)}</td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span className="inline-flex rounded-full bg-surface-200/80 px-3 py-1 text-xs font-semibold capitalize text-surface-700">{order.status ?? '—'}</span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <Link to={`/admin/orders/${order.orderId}`} className="text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors duration-200">View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right column: Low stock + Activity */}
        <div className="space-y-6">
          <div className="admin-stat-card">
            <div className="flex items-center justify-between border-b border-surface-200/80 px-5 py-4 bg-surface-50/50">
              <h2 className="font-display font-semibold text-surface-900">Low stock</h2>
              {(stats?.lowStockCount ?? 0) > 0 && (
                <Link to="/admin/products?stock=out" className="text-sm font-semibold text-amber-600 hover:text-amber-700">View all</Link>
              )}
            </div>
            <div className="p-4">
              {!stats?.lowStockProducts?.length ? (
                <p className="text-sm text-surface-500 font-medium">All products in stock.</p>
              ) : (
                <ul className="space-y-2">
                  {stats.lowStockProducts.map((p) => (
                    <li key={entityId(p)} className="flex items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50/50 px-3 py-2.5">
                      <span className="text-sm font-semibold text-surface-900 truncate max-w-[140px]">{p.name}</span>
                      <Link to={`/admin/products/${entityId(p)}`} className="text-sm font-semibold text-primary-700 hover:text-primary-800 shrink-0">Restock</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="border-b border-surface-200/80 px-5 py-4 bg-surface-50/50">
              <h2 className="font-display font-semibold text-surface-900">Activity</h2>
            </div>
            <div className="p-4">
              <ul className="space-y-3">
                {activityItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary-500 shadow-sm" />
                    <div>
                      <p className="font-semibold text-surface-800">{item.text}</p>
                      <p className="text-xs text-surface-500 font-medium">{item.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Quick stats + Revenue chart placeholder */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="admin-stat-card">
          <h2 className="font-display font-semibold text-surface-900">Quick stats</h2>
          <div className="mt-4 flex flex-wrap gap-6 text-sm">
            <span className="rounded-xl bg-surface-100/80 px-4 py-2 font-medium text-surface-600"><strong className="text-surface-900">{stats?.ordersToday ?? 0}</strong> orders today</span>
            <span className="rounded-xl bg-surface-100/80 px-4 py-2 font-medium text-surface-600"><strong className="text-surface-900">{stats?.ordersThisWeek ?? 0}</strong> orders this week</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <h2 className="font-display font-semibold text-surface-900">Revenue overview</h2>
          <div className="mt-4 flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-surface-50 to-surface-100/80 border border-surface-200/80 text-sm font-medium text-surface-500">
            Chart placeholder — connect analytics for trends
          </div>
        </div>
      </div>
    </div>
  );
}
