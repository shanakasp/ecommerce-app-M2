import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist, removeFromWishlist } from '../api/client';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import { entityId } from '../lib/entityId';
import type { Product } from '../types';

export default function Wishlist() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getWishlist()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [user]);

  const handleRemove = async (productId: string) => {
    try {
      await removeFromWishlist(productId);
      setProducts((prev) => prev.filter((p) => entityId(p) !== productId));
    } catch (e) {
      console.error(e);
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-surface-900">Wishlist</h1>
        <p className="mt-2 text-surface-600">Sign in to save items to your wishlist.</p>
        <Link to="/login" className="btn-primary mt-6 inline-block rounded-xl px-6 py-3">
          Sign in
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <h1 className="font-display text-3xl font-bold text-surface-900">Wishlist</h1>
      <p className="mt-1 text-surface-600">{products.length} item{products.length !== 1 ? 's' : ''}</p>

      {products.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-surface-200 bg-surface-50/50 p-12 text-center">
          <p className="text-surface-600">Your wishlist is empty.</p>
          <Link to="/products" className="btn-primary mt-4 inline-block rounded-xl px-6 py-3">
            Discover products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={entityId(product)} className="relative">
              <button
                type="button"
                onClick={() => handleRemove(entityId(product))}
                className="absolute right-2 top-2 z-10 rounded-full bg-white/90 p-2 shadow hover:bg-red-50 hover:text-red-600"
                aria-label="Remove from wishlist"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
