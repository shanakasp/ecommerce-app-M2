import { useEffect, useState } from 'react';
import {
  adminGetDiscounts,
  adminCreateDiscount,
  adminUpdateDiscount,
  adminDeleteDiscount,
} from '../../api/client';
import type { Discount } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';

export default function AdminDiscounts() {
  const { addToast } = useToast();
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ code: '', type: 'percentage' as 'percentage' | 'fixed', value: 10, minOrder: '', expiresAt: '', usageLimit: '' });
  const [deleteTarget, setDeleteTarget] = useState<Discount | null>(null);

  const load = () => {
    setLoading(true);
    adminGetDiscounts().then(setDiscounts).catch(() => setDiscounts([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    try {
      await adminCreateDiscount({
        code: form.code.trim(),
        type: form.type,
        value: form.value,
        minOrder: form.minOrder ? parseFloat(form.minOrder) : undefined,
        expiresAt: form.expiresAt || undefined,
        usageLimit: form.usageLimit ? parseInt(form.usageLimit, 10) : undefined,
      });
      addToast('Discount created', 'success');
      setShowForm(false);
      setForm({ code: '', type: 'percentage', value: 10, minOrder: '', expiresAt: '', usageLimit: '' });
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const toggleActive = async (d: Discount) => {
    try {
      await adminUpdateDiscount(d._id, { active: !d.active });
      addToast(d.active ? 'Discount deactivated' : 'Discount activated', 'success');
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminDeleteDiscount(deleteTarget._id);
      addToast('Discount deleted', 'success');
      setDeleteTarget(null);
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Discounts</h1>
          <p className="mt-1 text-sm text-surface-500">Coupon codes and promotions.</p>
        </div>
        <button type="button" onClick={() => setShowForm(true)} className="btn-primary rounded-lg px-4 py-2 text-sm">
          Add discount
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">New discount</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-surface-700">Code</label>
                <input value={form.code} onChange={(e) => setForm((p) => ({ ...p, code: e.target.value.toUpperCase() }))} className="input mt-1 w-full py-2" placeholder="SAVE10" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value as 'percentage' | 'fixed' }))} className="input mt-1 w-full py-2">
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed amount</option>
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-surface-700">Value</label>
                <input type="number" min={0} step={form.type === 'percentage' ? 1 : 0.01} value={form.value} onChange={(e) => setForm((p) => ({ ...p, value: parseFloat(e.target.value) || 0 }))} className="input mt-1 w-full py-2" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">Min order ($)</label>
                <input type="number" min={0} step={0.01} value={form.minOrder} onChange={(e) => setForm((p) => ({ ...p, minOrder: e.target.value }))} className="input mt-1 w-full py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">Usage limit</label>
                <input type="number" min={0} value={form.usageLimit} onChange={(e) => setForm((p) => ({ ...p, usageLimit: e.target.value }))} className="input mt-1 w-full py-2" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Expires at</label>
              <input type="datetime-local" value={form.expiresAt} onChange={(e) => setForm((p) => ({ ...p, expiresAt: e.target.value }))} className="input mt-1 w-full py-2" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary rounded-lg px-4 py-2 text-sm">Create</button>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-surface-200 px-4 py-2 text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      ) : (
        <div className="rounded-xl border border-surface-200 bg-white shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-surface-200">
            <thead className="bg-surface-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Code</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Type</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Value</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Used</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Status</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white">
              {discounts.map((d) => (
                <tr key={d._id}>
                  <td className="px-4 py-3 font-mono font-medium text-surface-900">{d.code}</td>
                  <td className="px-4 py-3 text-surface-600 capitalize">{d.type}</td>
                  <td className="px-4 py-3 text-right">{d.type === 'percentage' ? d.value + '%' : '$' + d.value.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right">{d.usedCount}{d.usageLimit ? ` / ${d.usageLimit}` : ''}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${d.active ? 'bg-green-100 text-green-700' : 'bg-surface-100 text-surface-600'}`}>{d.active ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => toggleActive(d)} className="text-sm font-medium text-primary-600 mr-3">{d.active ? 'Deactivate' : 'Activate'}</button>
                    <button type="button" onClick={() => setDeleteTarget(d)} className="text-sm text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal open={!!deleteTarget} title="Delete discount" message={deleteTarget ? `Delete code "${deleteTarget.code}"?` : ''} confirmLabel="Delete" variant="danger" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
