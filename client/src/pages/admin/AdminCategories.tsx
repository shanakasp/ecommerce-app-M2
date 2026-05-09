import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategories, adminDeleteCategory } from '../../api/client';
import type { Category } from '../../types';

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getCategories()
      .then(setCategories)
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await adminDeleteCategory(id);
      load();
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-surface-900">Categories</h1>
        <Link to="/admin/categories/new" className="btn-primary rounded-xl px-4 py-2.5 text-sm">
          Add category
        </Link>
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
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Slug</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {categories.map((c) => (
                  <tr key={c._id}>
                    <td className="px-4 py-3 font-medium text-surface-900">{c.name}</td>
                    <td className="px-4 py-3 text-surface-600">{c.slug}</td>
                    <td className="px-4 py-3 text-right">
                      <Link to={`/admin/categories/${c._id}`} className="text-sm font-medium text-primary-600 hover:text-primary-700 mr-3">
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(c._id, c.name)}
                        className="text-sm text-red-600 hover:text-red-700"
                      >
                        Delete
                      </button>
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
