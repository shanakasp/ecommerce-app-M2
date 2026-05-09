import { useEffect, useState } from 'react';
import {
  adminGetShippingOptions,
  adminCreateShippingOption,
  adminUpdateShippingOption,
  adminDeleteShippingOption,
} from '../../api/client';
import type { ShippingOption } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';

export default function AdminShipping() {
  const { addToast } = useToast();
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ShippingOption | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', price: 0, minOrder: '', description: '', estimatedDays: '' });
  const [deleteTarget, setDeleteTarget] = useState<ShippingOption | null>(null);

  const load = () => {
    setLoading(true);
    adminGetShippingOptions().then(setOptions).catch(() => setOptions([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    try {
      if (editing) {
        await adminUpdateShippingOption(editing._id, {
          name: form.name.trim(),
          price: Number(form.price) || 0,
          minOrder: form.minOrder ? Number(form.minOrder) : undefined,
          description: form.description.trim() || undefined,
          estimatedDays: form.estimatedDays.trim() || undefined,
        });
        addToast('Shipping option updated', 'success');
      } else {
        await adminCreateShippingOption({
          name: form.name.trim(),
          price: Number(form.price) || 0,
          minOrder: form.minOrder ? Number(form.minOrder) : undefined,
          description: form.description.trim() || undefined,
          estimatedDays: form.estimatedDays.trim() || undefined,
        });
        addToast('Shipping option created', 'success');
      }
      setShowForm(false);
      setEditing(null);
      setForm({ name: '', price: 0, minOrder: '', description: '', estimatedDays: '' });
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminDeleteShippingOption(deleteTarget._id);
      addToast('Shipping option deleted', 'success');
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
          <h1 className="text-xl font-semibold text-surface-900">Shipping options</h1>
          <p className="mt-1 text-sm text-surface-500">Configure shipping methods and rates.</p>
        </div>
        <button type="button" onClick={() => { setEditing(null); setForm({ name: '', price: 0, minOrder: '', description: '', estimatedDays: '' }); setShowForm(true); }} className="btn-primary rounded-lg px-4 py-2 text-sm">Add option</button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">{editing ? 'Edit shipping option' : 'New shipping option'}</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700">Name</label>
              <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input mt-1 w-full py-2" placeholder="Standard" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-surface-700">Price ($)</label>
                <input type="number" min={0} step={0.01} value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} className="input mt-1 w-full py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">Min order for free ($)</label>
                <input type="number" min={0} step={0.01} value={form.minOrder} onChange={(e) => setForm((p) => ({ ...p, minOrder: e.target.value }))} className="input mt-1 w-full py-2" placeholder="Optional" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Estimated delivery</label>
              <input value={form.estimatedDays} onChange={(e) => setForm((p) => ({ ...p, estimatedDays: e.target.value }))} className="input mt-1 w-full py-2" placeholder="e.g. 3-5 business days" />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Description</label>
              <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="input mt-1 w-full py-2" rows={2} />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary rounded-lg px-4 py-2 text-sm">Save</button>
              <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="rounded-lg border border-surface-200 px-4 py-2 text-sm">Cancel</button>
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
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Name</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Price</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Est. delivery</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white">
              {options.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-medium text-surface-900">{o.name}</td>
                  <td className="px-4 py-3 text-right">${o.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-surface-600">{o.estimatedDays || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => { setEditing(o); setForm({ name: o.name, price: o.price, minOrder: o.minOrder ? String(o.minOrder) : '', description: o.description || '', estimatedDays: o.estimatedDays || '' }); setShowForm(true); }} className="text-sm font-medium text-primary-600 mr-3">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget(o)} className="text-sm text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal open={!!deleteTarget} title="Delete shipping option" message={deleteTarget ? 'Delete "' + deleteTarget.name + '"?' : ''} confirmLabel="Delete" variant="danger" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
