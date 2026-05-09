import { useEffect, useState } from 'react';
import { adminGetBrands, adminCreateBrand, adminUpdateBrand, adminDeleteBrand } from '../../api/client';
import type { Brand } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';

export default function AdminBrands() {
  const { addToast } = useToast();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Brand | null>(null);

  const load = () => {
    setLoading(true);
    adminGetBrands().then(setBrands).catch(() => setBrands([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      if (editing) {
        await adminUpdateBrand(editing._id, { name: name.trim(), description: description.trim() || undefined });
        addToast('Brand updated', 'success');
      } else {
        await adminCreateBrand({ name: name.trim(), description: description.trim() || undefined });
        addToast('Brand created', 'success');
      }
      setShowForm(false);
      setEditing(null);
      setName('');
      setDescription('');
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminDeleteBrand(deleteTarget._id);
      addToast('Brand deleted', 'success');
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
          <h1 className="text-xl font-semibold text-surface-900">Brands</h1>
          <p className="mt-1 text-sm text-surface-500">Manage product brands.</p>
        </div>
        <button type="button" onClick={() => { setEditing(null); setName(''); setDescription(''); setShowForm(true); }} className="btn-primary rounded-lg px-4 py-2 text-sm">Add brand</button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">{editing ? 'Edit brand' : 'New brand'}</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700">Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="input mt-1 w-full py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="input mt-1 w-full py-2" rows={2} />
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
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Slug</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white">
              {brands.map((b) => (
                <tr key={b._id}>
                  <td className="px-4 py-3 font-medium text-surface-900">{b.name}</td>
                  <td className="px-4 py-3 text-surface-600">{b.slug}</td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => { setEditing(b); setName(b.name); setDescription(b.description || ''); setShowForm(true); }} className="text-sm font-medium text-primary-600 mr-3">Edit</button>
                    <button type="button" onClick={() => setDeleteTarget(b)} className="text-sm text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal open={!!deleteTarget} title="Delete brand" message={deleteTarget ? 'Delete "' + deleteTarget.name + '"?' : ''} confirmLabel="Delete" variant="danger" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
