import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminBreadcrumbs from './admin/AdminBreadcrumbs';

const navSections = [
  {
    label: 'Overview',
    items: [
      { path: '/admin', label: 'Dashboard', icon: 'dashboard' },
      { path: '/admin/analytics', label: 'Analytics', icon: 'analytics' },
      { path: '/admin/reports', label: 'Reports', icon: 'reports' },
    ],
  },
  {
    label: 'Sales',
    items: [
      { path: '/admin/orders', label: 'Orders', icon: 'orders' },
      { path: '/admin/invoices', label: 'Invoices', icon: 'invoices' },
      { path: '/admin/returns', label: 'Returns', icon: 'returns' },
    ],
  },
  {
    label: 'Catalog',
    items: [
      { path: '/admin/products', label: 'Products', icon: 'products' },
      { path: '/admin/categories', label: 'Categories', icon: 'categories' },
    ],
  },
  {
    label: 'People & content',
    items: [
      { path: '/admin/users', label: 'Users', icon: 'users' },
      { path: '/admin/reviews', label: 'Reviews', icon: 'reviews' },
      { path: '/admin/content', label: 'Content', icon: 'content' },
    ],
  },
  {
    label: 'Settings',
    items: [
      { path: '/admin/settings', label: 'General', icon: 'settings' },
      { path: '/admin/shipping', label: 'Shipping', icon: 'shipping' },
    ],
  },
];

function NavIcon({ name }: { name: string }) {
  const c = 'h-5 w-5 shrink-0';
  if (name === 'dashboard')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 6h6m-3 0v3m0 3v3m0-3h3m-3 0h-3" />
      </svg>
    );
  if (name === 'orders')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    );
  if (name === 'products')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    );
  if (name === 'categories')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    );
  if (name === 'users')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    );
  if (name === 'reviews')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    );
  if (name === 'content')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  if (name === 'analytics')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    );
  if (name === 'reports')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  if (name === 'invoices')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    );
  if (name === 'returns')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    );
  if (name === 'settings')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    );
  if (name === 'shipping')
    return (
      <svg className={c} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    );
  return null;
}

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-white to-surface-100/50">
      <div className="flex">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-surface-200/80 bg-white/95 backdrop-blur-xl shadow-xl transition-transform duration-300 ease-out lg:static lg:translate-x-0 lg:shadow-none ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-surface-200/80 px-5">
            <Link to="/admin" className="font-display text-lg font-bold tracking-tight text-surface-900" onClick={() => setSidebarOpen(false)}>
              Admin
            </Link>
            <button type="button" onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 lg:hidden hover:bg-surface-100" aria-label="Close menu">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <nav className="overflow-y-auto py-5">
            {navSections.map((section) => (
              <div key={section.label} className="px-3 pb-4">
                <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-surface-500">{section.label}</p>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const active = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path + '/'));
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                          active
                            ? 'bg-gradient-to-r from-primary-50 to-primary-100/80 text-primary-800 shadow-sm border-l-4 border-primary-500 pl-4'
                            : 'text-surface-700 hover:bg-surface-100 border-l-4 border-transparent pl-4'
                        }`}
                      >
                        <NavIcon name={item.icon} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="mt-4 border-t border-surface-200/80 pt-4">
              <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-surface-600 hover:bg-surface-100 transition-colors duration-200" onClick={() => setSidebarOpen(false)}>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Back to store
              </Link>
            </div>
          </nav>
        </aside>

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-surface-200/80 bg-white/90 backdrop-blur-xl shadow-sm px-4 lg:px-6 transition-shadow duration-200">
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 lg:hidden hover:bg-surface-100 transition-colors duration-200" aria-label="Open menu">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <AdminBreadcrumbs />
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-surface-700 hover:bg-surface-100 transition-colors duration-200"
              >
                <span className="hidden sm:inline max-w-[120px] truncate">{user?.name}</span>
                <svg className="h-5 w-5 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </button>
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} aria-hidden />
                  <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-surface-200/80 bg-white/95 backdrop-blur-xl py-1 shadow-lg z-50 animate-slide-down">
                    <p className="px-4 py-2 text-xs text-surface-500 truncate">{user?.email}</p>
                    <button type="button" onClick={() => { logout(); setUserMenuOpen(false); navigate('/'); }} className="block w-full px-4 py-2 text-left text-sm text-surface-700 hover:bg-surface-50 transition-colors duration-200">
                      Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          </header>
          <main className="flex-1 p-4 lg:p-6 animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden animate-fade-in" onClick={() => setSidebarOpen(false)} aria-hidden />}
    </div>
  );
}
