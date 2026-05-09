import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllContent, adminDeleteContent } from '../../api/client';

interface ContentItem {
  slug: string;
  title: string;
}

export default function AdminContent() {
  const [list, setList] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getAllContent()
      .then((res) => setList(Array.isArray(res) ? res : []))
      .catch(() => setList([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (slug: string, title: string) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await adminDeleteContent(slug);
      load();
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-surface-900">Content pages</h1>
        <Link to="/admin/content/new" className="btn-primary rounded-xl px-4 py-2.5 text-sm">Add page</Link>
      </div>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      ) : (
        <div className="rounded-xl border border-surface-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-surface-200">
              <thead className="bg-surface-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Slug</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {list.map((item) => (
                  <tr key={item.slug}>
                    <td className="px-4 py-3 font-medium text-surface-900">{item.title}</td>
                    <td className="px-4 py-3 text-surface-600">{item.slug}</td>
                    <td className="px-4 py-3 text-right">
                      <Link to={`/admin/content/${item.slug}`} className="text-sm font-medium text-primary-600 hover:text-primary-700 mr-3">Edit</Link>
                      <button type="button" onClick={() => handleDelete(item.slug, item.title)} className="text-sm text-red-600 hover:text-red-700">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
