import { Link, useLocation } from 'react-router-dom';

const pathLabels: Record<string, string> = {
  '': 'Dashboard',
  products: 'Products',
  categories: 'Categories',
  orders: 'Orders',
  users: 'Users',
  content: 'Content',
  reviews: 'Reviews',
  new: 'New',
  login: 'Login',
  register: 'Register',
};

export default function AdminBreadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.replace(/^\/admin\/?/, '').split('/').filter(Boolean);
  if (pathnames.length === 0) return <span className="text-sm font-medium text-surface-900">Dashboard</span>;
  return (
    <nav className="flex items-center gap-2 text-sm text-surface-600">
      <Link to="/admin" className="hover:text-surface-900">Dashboard</Link>
      {pathnames.map((segment, i) => {
        const path = '/admin/' + pathnames.slice(0, i + 1).join('/');
        const label = pathLabels[segment] ?? (segment.length === 24 ? 'Edit' : segment);
        const isLast = i === pathnames.length - 1;
        return (
          <span key={path} className="flex items-center gap-2">
            <span>/</span>
            {isLast ? (
              <span className="font-medium text-surface-900">{label}</span>
            ) : (
              <Link to={path} className="hover:text-surface-900">{label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
