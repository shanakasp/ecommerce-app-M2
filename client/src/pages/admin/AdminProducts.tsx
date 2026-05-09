import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts, getCategories, adminDeleteProduct } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { entityId } from '../../lib/entityId';
import type { Product, Category } from '../../types';

export default function AdminProducts() {
  const [searchParams] = useSearchParams();
  const { addToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'in' | 'out'>(() =>
    searchParams.get('stock') === 'out' ? 'out' : 'all'
  );
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  const load = () => {
    setLoading(true);
    const params: Record<string, string | number> = { page, limit: 20 };
    if (search) params.search = search;
    if (categoryFilter) params.category = categoryFilter;
    if (stockFilter === 'in') params.inStock = 'true';
    if (stockFilter === 'out') params.inStock = 'false';
    getProducts(params)
      .then((res) => {
        setProducts(res.products);
        setTotal(res.total);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [page, search, categoryFilter, stockFilter]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminDeleteProduct(deleteTarget.id);
      addToast('Product deleted', 'success');
      setDeleteTarget(null);
      load();
    } catch (e) {
      addToast((e as Error).message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Products</h1>
          <p className="mt-1 text-sm text-surface-500">Manage your product catalog.</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary rounded-lg px-4 py-2.5 text-sm">
          Add product
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="input max-w-xs py-2 text-sm"
        />
        <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }} className="input w-40 py-2 text-sm">
          <option value="">All categories</option>
          {categories.map((c) => <option key={entityId(c)} value={entityId(c)}>{c.name}</option>)}
        </select>
        <select value={stockFilter} onChange={(e) => { setStockFilter(e.target.value as 'all' | 'in' | 'out'); setPage(1); }} className="input w-36 py-2 text-sm">
          <option value="all">All stock</option>
          <option value="in">In stock</option>
          <option value="out">Out of stock</option>
        </select>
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
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Stock</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {products.map((p) => (
                  <tr key={entityId(p)}>
                    <td className="px-4 py-3">
                      <div className="font-medium text-surface-900">{p.name}</div>
                      <div className="text-xs text-surface-500">{p.slug}</div>
                    </td>
                    <td className="px-4 py-3 text-surface-600">${Number(p.price).toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={p.inStock ? 'text-green-600' : 'text-red-600'}>
                        {p.inStock ? 'In stock' : 'Out of stock'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link to={`/admin/products/${entityId(p)}`} className="text-sm font-medium text-primary-600 hover:text-primary-700 mr-3">
                        Edit
                      </Link>
                      <button type="button" onClick={() => setDeleteTarget({ id: entityId(p), name: p.name })} className="text-sm text-red-600 hover:text-red-700">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {total === 0 && !loading && (
            <p className="p-6 text-center text-sm text-surface-500">No products match your filters.</p>
          )}
          {total > 20 && (
            <div className="flex items-center justify-between border-t border-surface-200 px-4 py-3">
              <p className="text-sm text-surface-600">
                Page {page} of {Math.ceil(total / 20)}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= Math.ceil(total / 20)}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete product"
        message={deleteTarget ? <>Permanently delete &quot;{deleteTarget.name}&quot;? This cannot be undone.</> : ''}
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
