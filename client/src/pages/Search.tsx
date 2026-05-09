import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/client';
import ProductCard from '../components/ProductCard';
import { entityId } from '../lib/entityId';
import type { PaginatedProducts } from '../types';

export default function Search() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [data, setData] = useState<PaginatedProducts>({ products: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q.trim()) {
      setData({ products: [], total: 0, page: 1, pages: 0 });
      setLoading(false);
      return;
    }
    setLoading(true);
    getProducts({ search: q, page: 1, limit: 24 })
      .then(setData)
      .catch(() => setData({ products: [], total: 0, page: 1, pages: 0 }))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <h1 className="font-display text-3xl font-bold text-surface-900">
        {q ? `Search: "${q}"` : 'Search'}
      </h1>
      <p className="mt-1 text-surface-600">
        {q ? `${data.total} result${data.total !== 1 ? 's' : ''}` : 'Enter a search term in the header.'}
      </p>

      {loading && (
        <div className="mt-10 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      )}

      {!loading && q && data.products.length === 0 && (
        <div className="mt-12 rounded-2xl border border-surface-200 bg-surface-50/50 p-12 text-center">
          <p className="text-surface-600">No products found for &quot;{q}&quot;.</p>
        </div>
      )}

      {!loading && data.products.length > 0 && (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard key={entityId(product)} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
