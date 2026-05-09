import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getCategories, adminCreateCategory, adminUpdateCategory } from '../../api/client';
import ImageUploadField from '../../components/admin/ImageUploadField';

export default function CategoryForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id && id !== 'new';
  const navigate = useNavigate();
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', slug: '', image: '' });

  useEffect(() => {
    if (!isEdit) return;
    getCategories()
      .then((list) => {
        const c = list.find((x) => x._id === id);
        if (c) setForm({ name: c.name, slug: c.slug ?? '', image: (c as { image?: string }).image ?? '' });
      })
      .catch(() => setError('Category not found'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isEdit) {
        await adminUpdateCategory(id!, { name: form.name, slug: form.slug, image: form.image || undefined });
      } else {
        await adminCreateCategory({ name: form.name, slug: form.slug, image: form.image || undefined });
      }
      navigate('/admin/categories');
    } catch (err) {
      setError((err as Error).message);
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
    <div className="mx-auto max-w-md space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/categories" className="text-surface-500 hover:text-surface-700">← Categories</Link>
        <h1 className="font-display text-2xl font-bold text-surface-900">{isEdit ? 'Edit category' : 'New category'}</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div>
          <label className="block text-sm font-medium text-surface-700">Name *</label>
          <input type="text" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input mt-1 w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Slug</label>
          <input type="text" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="input mt-1 w-full" placeholder="Auto from name if empty" />
        </div>
        <ImageUploadField
          label="Image"
          value={form.image}
          onChange={(url) => setForm((f) => ({ ...f, image: url }))}
          onError={setError}
          placeholder="https://… or upload from computer"
        />
        <div className="flex gap-3 pt-4">
          <button type="submit" disabled={saving} className="btn-primary rounded-xl px-4 py-2.5">{saving ? 'Saving…' : isEdit ? 'Update' : 'Create'}</button>
          <Link to="/admin/categories" className="rounded-xl border border-surface-200 px-4 py-2.5 text-sm font-medium hover:bg-surface-50">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
