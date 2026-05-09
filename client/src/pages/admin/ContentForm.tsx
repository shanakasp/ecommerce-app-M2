import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getContentBySlug, adminCreateContent, adminUpdateContent } from '../../api/client';

export default function ContentForm() {
  const { slug } = useParams<{ slug: string }>();
  const isEdit = slug && slug !== 'new';
  const navigate = useNavigate();
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ slug: '', title: '', body: '', metaDescription: '' });

  useEffect(() => {
    if (!isEdit) {
      setLoading(false);
      return;
    }
    getContentBySlug(slug!)
      .then((c) => {
        const data = c as { slug?: string; title: string; body: string; metaDescription?: string };
        setForm({
          slug: data.slug ?? slug!,
          title: data.title ?? '',
          body: data.body ?? '',
          metaDescription: data.metaDescription ?? '',
        });
      })
      .catch(() => setError('Page not found'))
      .finally(() => setLoading(false));
  }, [slug, isEdit]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isEdit) {
        await adminUpdateContent(slug!, { title: form.title, body: form.body, metaDescription: form.metaDescription || undefined });
      } else {
        await adminCreateContent({
          slug: form.slug,
          title: form.title,
          body: form.body,
          metaDescription: form.metaDescription || undefined,
        });
      }
      navigate('/admin/content');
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
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/content" className="text-surface-500 hover:text-surface-700">← Content</Link>
        <h1 className="font-display text-2xl font-bold text-surface-900">{isEdit ? 'Edit page' : 'New page'}</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div>
          <label className="block text-sm font-medium text-surface-700">Slug *</label>
          <input
            type="text"
            required
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            className="input mt-1 w-full"
            placeholder="e.g. about-us"
            disabled={isEdit}
          />
          {isEdit && <p className="mt-1 text-xs text-surface-500">Slug cannot be changed when editing.</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="input mt-1 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Body *</label>
          <textarea
            required
            rows={12}
            value={form.body}
            onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
            className="input mt-1 w-full font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Meta description</label>
          <input
            type="text"
            value={form.metaDescription}
            onChange={(e) => setForm((f) => ({ ...f, metaDescription: e.target.value }))}
            className="input mt-1 w-full"
          />
        </div>
        <div className="flex gap-3 pt-4">
          <button type="submit" disabled={saving} className="btn-primary rounded-xl px-4 py-2.5">
            {saving ? 'Saving…' : isEdit ? 'Update' : 'Create'}
          </button>
          <Link to="/admin/content" className="rounded-xl border border-surface-200 px-4 py-2.5 text-sm font-medium hover:bg-surface-50">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
