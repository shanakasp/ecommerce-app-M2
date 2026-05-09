import { useEffect, useState } from 'react';
import { adminGetReviews, adminDeleteReview } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';

interface ReviewRow {
  _id: string;
  product: { name: string; slug: string };
  user?: { name: string; email: string };
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function AdminReviews() {
  const { addToast } = useToast();
  const [data, setData] = useState<{ reviews: ReviewRow[]; total: number; page: number; pages: number }>({
    reviews: [],
    total: 0,
    page: 1,
    pages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    adminGetReviews({ page: data.page, limit: 20 })
      .then(setData)
      .catch(() => setData({ reviews: [], total: 0, page: 1, pages: 0 }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [data.page]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminDeleteReview(deleteId);
      addToast('Review deleted', 'success');
      setDeleteId(null);
      load();
    } catch (e) {
      addToast((e as Error).message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Reviews</h1>
          <p className="mt-1 text-sm text-surface-500">Manage product reviews.</p>
        </div>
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
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">User</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Rating</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Comment</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Date</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {data.reviews.map((r) => (
                  <tr key={r._id}>
                    <td className="px-4 py-3 text-sm font-medium text-surface-900">{r.product?.name ?? '—'}</td>
                    <td className="px-4 py-3 text-sm text-surface-600">{r.name ?? r.user?.name ?? '—'}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">{r.rating} ★</span>
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 text-sm text-surface-600" title={r.comment}>{r.comment}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-surface-500">{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : '—'}</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" onClick={() => setDeleteId(r._id)} className="text-sm text-red-600 hover:text-red-700">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.pages > 1 && (
            <div className="flex items-center justify-between border-t border-surface-200 px-4 py-3">
              <p className="text-sm text-surface-600">Page {data.page} of {data.pages}</p>
              <div className="flex gap-2">
                <button type="button" disabled={data.page <= 1} onClick={() => setData((d) => ({ ...d, page: d.page - 1 }))} className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50">Previous</button>
                <button type="button" disabled={data.page >= data.pages} onClick={() => setData((d) => ({ ...d, page: d.page + 1 }))} className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50">Next</button>
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        open={!!deleteId}
        title="Delete review"
        message="This review will be permanently removed. This cannot be undone."
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
