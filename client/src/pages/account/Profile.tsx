import { useState, FormEvent } from 'react';
import { useOutletContext } from 'react-router-dom';
import { updateProfile } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import type { User } from '../../types';

export default function Profile() {
  const { user } = useOutletContext<{ user: User }>();
  const { refreshUser } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await updateProfile({ name, email });
      await refreshUser();
      setMessage('Profile updated.');
    } catch (err) {
      setMessage((err as Error).message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold text-surface-900">Profile</h2>
      <form onSubmit={handleSubmit} className="mt-4 max-w-md space-y-4">
        {message && (
          <p className={"text-sm " + (message.includes('updated') ? 'text-green-600' : 'text-red-600')}>{message}</p>
        )}
        <div>
          <label className="block text-sm font-medium text-surface-700">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="input mt-1" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input mt-1" />
        </div>
        <button type="submit" disabled={saving} className="btn-primary rounded-xl py-2.5 px-5">
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </form>
    </div>
  );
}
