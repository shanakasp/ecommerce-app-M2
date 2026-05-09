import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminRegister } from '../../api/client';

export default function AdminRegister() {
  const navigate = useNavigate();
  const { loginSuccess } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await adminRegister({ name, email, password, inviteCode });
      loginSuccess(token);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError((err as Error).message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-50 px-4">
      <div className="w-full max-w-md">
        <div className="rounded-lg border border-surface-200 bg-white p-8 shadow-sm">
          <h1 className="text-xl font-semibold text-surface-900">Create admin account</h1>
          <p className="mt-1 text-sm text-surface-600">Register with a valid invite code.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>
            )}
            <div>
              <label htmlFor="admin-reg-name" className="block text-sm font-medium text-surface-700">Name</label>
              <input
                id="admin-reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="input mt-1"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="admin-reg-email" className="block text-sm font-medium text-surface-700">Email</label>
              <input
                id="admin-reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input mt-1"
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="admin-reg-password" className="block text-sm font-medium text-surface-700">Password</label>
              <input
                id="admin-reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="input mt-1"
                autoComplete="new-password"
              />
              <p className="mt-1 text-xs text-surface-500">At least 6 characters</p>
            </div>
            <div>
              <label htmlFor="admin-invite-code" className="block text-sm font-medium text-surface-700">Invite code</label>
              <input
                id="admin-invite-code"
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                required
                className="input mt-1"
                placeholder="From your administrator"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
              {loading ? 'Creating account…' : 'Create admin account'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-surface-600">
            Already have an account?{' '}
            <Link to="/admin/login" className="font-medium text-primary-700 hover:text-primary-800">
              Sign in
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
