import { useEffect, useState } from 'react';
import { adminGetSettings, adminUpdateSettings } from '../../api/client';
import { useToast } from '../../context/ToastContext';

export default function AdminSettings() {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ storeName: '', supportEmail: '', currency: 'USD', notifyOnOrder: true, notifyOnNewUser: false });

  useEffect(() => {
    adminGetSettings()
      .then((s) => {
        setForm({
          storeName: s.storeName || '',
          supportEmail: s.supportEmail || '',
          currency: s.currency || 'USD',
          notifyOnOrder: s.notifyOnOrder ?? true,
          notifyOnNewUser: s.notifyOnNewUser ?? false,
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminUpdateSettings(form);
      addToast('Settings saved', 'success');
    } catch (err) {
      addToast((err as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">General settings</h1>
        <p className="mt-1 text-sm text-surface-500">Store name, contact, and currency.</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-6 rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        <div>
          <label className="block text-sm font-medium text-surface-700">Store name</label>
          <input value={form.storeName} onChange={(e) => setForm((p) => ({ ...p, storeName: e.target.value }))} className="input mt-1 w-full py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Support email</label>
          <input type="email" value={form.supportEmail} onChange={(e) => setForm((p) => ({ ...p, supportEmail: e.target.value }))} className="input mt-1 w-full py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Currency</label>
          <select value={form.currency} onChange={(e) => setForm((p) => ({ ...p, currency: e.target.value }))} className="input mt-1 w-full py-2">
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="notifyOnOrder" checked={form.notifyOnOrder} onChange={(e) => setForm((p) => ({ ...p, notifyOnOrder: e.target.checked }))} className="rounded border-surface-300" />
          <label htmlFor="notifyOnOrder" className="text-sm font-medium text-surface-700">Notify on new order</label>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="notifyOnNewUser" checked={form.notifyOnNewUser} onChange={(e) => setForm((p) => ({ ...p, notifyOnNewUser: e.target.checked }))} className="rounded border-surface-300" />
          <label htmlFor="notifyOnNewUser" className="text-sm font-medium text-surface-700">Notify on new user</label>
        </div>
        <button type="submit" disabled={saving} className="btn-primary rounded-lg px-4 py-2 text-sm">Save settings</button>
      </form>
    </div>
  );
}
