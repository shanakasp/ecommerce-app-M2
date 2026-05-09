import { Link, useLocation } from 'react-router-dom';

const titles: Record<string, string> = {
  analytics: 'Analytics',
  reports: 'Reports',
  invoices: 'Invoices',
  returns: 'Returns',
  settings: 'General settings',
  shipping: 'Shipping',
};

export default function AdminPlaceholder() {
  const { pathname } = useLocation();
  const path = pathname.replace(/^\/admin\/?/, '').replace(/\/$/, '') || 'page';
  const title = titles[path] ?? path.charAt(0).toUpperCase() + path.slice(1);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-surface-200 bg-white p-12 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-100">
        <svg className="h-8 w-8 text-surface-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-surface-900">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-surface-500">
        This section is coming soon. Use the sidebar to manage orders, products, and content.
      </p>
      <Link to="/admin" className="mt-6 text-sm font-medium text-primary-600 hover:text-primary-700">
        ← Back to Dashboard
      </Link>
    </div>
  );
}
