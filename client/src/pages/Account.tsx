import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const nav = [
  { path: '/account', label: 'Profile' },
  { path: '/account/orders', label: 'Order history' },
  { path: '/account/addresses', label: 'Addresses' },
];

export default function Account() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <h1 className="font-display text-3xl font-bold text-surface-900">My account</h1>
      <p className="mt-1 text-surface-600">Manage your profile and orders.</p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <nav className="lg:w-56 flex-shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-surface-200 bg-white px-4 py-3 lg:hidden"
          >
            <span className="font-medium">Menu</span>
            <svg className={`h-5 w-5 transition ${menuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <ul className={`mt-2 space-y-1 rounded-xl border border-surface-200 bg-white p-2 ${menuOpen ? 'block' : 'hidden lg:block'}`}>
            {nav.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    location.pathname === item.path
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-surface-700 hover:bg-surface-50'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Sign out
              </button>
            </li>
          </ul>
        </nav>
        <div className="min-w-0 flex-1">
          <Outlet context={{ user }} />
        </div>
      </div>
    </div>
  );
}
