import { useEffect, useState } from 'react';
import {
  adminGetCampaigns,
  adminCreateCampaign,
  adminUpdateCampaign,
  adminDeleteCampaign,
} from '../../api/client';
import type { Campaign } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';

export default function AdminCampaigns() {
  const { addToast } = useToast();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Campaign | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'banner' as 'banner' | 'email', content: '', startDate: '', endDate: '', active: true });
  const [deleteTarget, setDeleteTarget] = useState<Campaign | null>(null);

  const load = () => {
    setLoading(true);
    adminGetCampaigns().then(setCampaigns).catch(() => setCampaigns([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    try {
      if (editing) {
        await adminUpdateCampaign(editing._id, { ...form, startDate: form.startDate || undefined, endDate: form.endDate || undefined });
        addToast('Campaign updated', 'success');
      } else {
        await adminCreateCampaign({ ...form, startDate: form.startDate || undefined, endDate: form.endDate || undefined });
        addToast('Campaign created', 'success');
      }
      setShowForm(false);
      setEditing(null);
      setForm({ name: '', type: 'banner', content: '', startDate: '', endDate: '', active: true });
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const openEdit = (c: Campaign) => {
    setEditing(c);
    setForm({
      name: c.name,
      type: c.type,
      content: c.content || '',
      startDate: c.startDate ? c.startDate.slice(0, 16) : '',
      endDate: c.endDate ? c.endDate.slice(0, 16) : '',
      active: c.active,
    });
    setShowForm(true);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminDeleteCampaign(deleteTarget._id);
      addToast('Campaign deleted', 'success');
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
          <h1 className="text-xl font-semibold text-surface-900">Campaigns</h1>
          <p className="mt-1 text-sm text-surface-500">Marketing campaigns and banners.</p>
        </div>
        <button type="button" onClick={() => { setEditing(null); setForm({ name: '', type: 'banner', content: '', startDate: '', endDate: '', active: true }); setShowForm(true); }} className="btn-primary rounded-lg px-4 py-2 text-sm">
          Add campaign
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">{editing ? 'Edit campaign' : 'New campaign'}</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700">Name</label>
              <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input mt-1 w-full py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Type</label>
              <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value as 'banner' | 'email' }))} className="input mt-1 w-full py-2">
                <option value="banner">Banner</option>
                <option value="email">Email</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Content</label>
              <textarea value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} className="input mt-1 w-full py-2" rows={4} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-surface-700">Start date</label>
                <input type="datetime-local" value={form.startDate} onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))} className="input mt-1 w-full py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">End date</label>
                <input type="datetime-local" value={form.endDate} onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))} className="input mt-1 w-full py-2" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="active" checked={form.active} onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))} className="rounded border-surface-300" />
              <label htmlFor="active" className="text-sm font-medium text-surface-700">Active</label>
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
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Type</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Status</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white">
              {campaigns.map((c) => (
                <tr key={c._id}>
                  <td className="px-4 py-3 font-medium text-surface-900">{c.name}</td>
                  <td className="px-4 py-3 text-surface-600 capitalize">{c.type}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${c.active ? 'bg-green-100 text-green-700' : 'bg-surface-100 text-surface-600'}`}>{c.active ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => openEdit(c)} className="text-sm font-medium text-primary-600 mr-3">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget(c)} className="text-sm text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal open={!!deleteTarget} title="Delete campaign" message={deleteTarget ? `Delete "${deleteTarget.name}"?` : ''} confirmLabel="Delete" variant="danger" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
