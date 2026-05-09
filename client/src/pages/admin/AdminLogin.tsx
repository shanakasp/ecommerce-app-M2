import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { login, getMe } from '../../api/client';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { loginSuccess } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await login({ email, password });
      loginSuccess(token);
      const userData = await getMe();
      if ((userData as { role?: string }).role !== 'admin') {
        setError('This account is not an admin. Sign in on the main site instead.');
        setLoading(false);
        return;
      }
      navigate('/admin', { replace: true });
    } catch (err) {
      setError((err as Error).message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-surface-50 via-white to-surface-100/50 px-4">
      <div className="w-full max-w-md animate-slide-up">
        <div className="rounded-2xl border border-surface-200/80 bg-white/95 backdrop-blur-sm p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
          <h1 className="font-display text-xl font-bold tracking-tight text-surface-900 sm:text-2xl">Admin sign in</h1>
          <p className="mt-1.5 text-sm text-surface-600 font-medium">Sign in with your admin account.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 animate-scale-in">{error}</div>
            )}
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-surface-700">Email</label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input mt-1"
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-surface-700">Password</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input mt-1"
                autoComplete="current-password"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full rounded-2xl py-3 font-semibold">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-surface-600">
            Need an admin account?{' '}
            <Link to="/admin/register" className="font-medium text-primary-700 hover:text-primary-800">
              Register
            </Link>
          </p>
        </div>
        <p className="mt-4 text-center">
          <Link to="/" className="text-sm text-surface-500 hover:text-surface-700">← Back to store</Link>
        </p>
      </div>
    </div>
  );
}
