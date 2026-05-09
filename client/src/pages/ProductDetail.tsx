import { useEffect, useState, FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug, getRelatedProducts, getReviews, createReview, toggleWishlist, getWishlist } from '../api/client';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import { entityId } from '../lib/entityId';
import type { Product, Review } from '../types';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [inWishlist, setInWishlist] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!slug) return;
    getProductBySlug(slug)
      .then((p) => {
        setProduct(p);
        if (p) {
          getRelatedProducts(slug).then(setRelated).catch(() => {});
          getReviews(entityId(p)).then(setReviews).catch(() => {});
        }
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!user || !product) return;
    getWishlist()
      .then((list) => setInWishlist(list.some((w) => entityId(w) === entityId(product))))
      .catch(() => {});
  }, [user, product]);

  const handleWishlist = async () => {
    if (!user || !product) return;
    try {
      await toggleWishlist(entityId(product));
      setInWishlist((v) => !v);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !product) return;
    setSubmittingReview(true);
    try {
      const newReview = await createReview(entityId(product), {
        rating: reviewForm.rating,
        comment: reviewForm.comment,
      });
      setReviews((prev) => [newReview, ...prev]);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container py-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-2 animate-pulse">
          <div className="aspect-square rounded-2xl bg-surface-200" />
          <div className="space-y-4">
            <div className="h-8 bg-surface-200 rounded w-2/3" />
            <div className="h-4 bg-surface-200 rounded w-1/2" />
            <div className="h-24 bg-surface-200 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-container py-16 text-center">
        <p className="text-surface-600">{error || 'Product not found.'}</p>
        <Link to="/products" className="mt-4 inline-block text-primary-600 hover:underline">
          Back to products
        </Link>
      </div>
    );
  }

  const hasDiscount = product.compareAtPrice != null && product.compareAtPrice > product.price;
  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <div className="page-container py-8 lg:py-12 animate-fade-in">
      <nav className="mb-8 flex flex-wrap items-center gap-1 text-sm text-surface-500">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary-600">Products</Link>
        {product.category && (
          <>
            <span>/</span>
            <Link to={`/category/${product.category.slug}`} className="hover:text-primary-600">{product.category.name}</Link>
          </>
        )}
        <span>/</span>
        <span className="text-surface-900 truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl bg-surface-100 shadow-card">
          {product.image ? (
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-surface-400">
              <svg className="h-32 w-32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
              </svg>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <h1 className="section-heading">{product.name}</h1>
          {product.category && (
            <Link to={`/category/${product.category.slug}`} className="mt-2 inline-block text-sm font-medium text-primary-600 hover:text-primary-700">
              {product.category.name}
            </Link>
          )}
          {avgRating && (
            <p className="mt-2 flex items-center gap-1 text-sm text-surface-600">
              <span className="font-medium text-amber-600">★ {avgRating}</span>
              <span>({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
            </p>
          )}
          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-surface-900">${product.price.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-xl text-surface-400 line-through">${product.compareAtPrice!.toFixed(2)}</span>
            )}
          </div>
          <p className="mt-2 text-sm text-surface-500">Tax included. Free shipping on orders over $50.</p>
          <p className="mt-6 text-surface-600 leading-relaxed">{product.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2">
              <span className="text-sm font-medium text-surface-700">Quantity</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="input w-20 py-2 text-center"
              />
            </label>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="btn-primary rounded-xl px-8 py-3 disabled:opacity-50"
            >
              {added ? 'Added to cart ✓' : product.inStock ? 'Add to cart' : 'Out of stock'}
            </button>
            {user && (
              <button
                type="button"
                onClick={handleWishlist}
                className={"rounded-xl border p-3 " + (inWishlist ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-surface-300 hover:bg-surface-50')}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <svg className="h-5 w-5" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            )}
          </div>

          <Link to="/cart" className="mt-6 inline-block text-sm font-medium text-primary-600 hover:text-primary-700">
            View cart →
          </Link>
        </div>
      </div>

      <section className="mt-16 border-t border-surface-200 pt-16">
        <h2 className="section-heading text-xl">Reviews</h2>
        {user && (
          <form onSubmit={handleReviewSubmit} className="mt-6 card-elevated p-6">
            <label className="block text-sm font-medium text-surface-700">Your rating</label>
            <select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm((f) => ({ ...f, rating: Number(e.target.value) }))}
              className="input mt-1 w-24"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>
              ))}
            </select>
            <label className="mt-4 block text-sm font-medium text-surface-700">Comment</label>
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
              required
              rows={3}
              className="input mt-1"
              placeholder="Share your experience..."
            />
            <button type="submit" disabled={submittingReview} className="btn-primary mt-4 rounded-xl py-2.5 px-5">
              {submittingReview ? 'Submitting…' : 'Submit review'}
            </button>
          </form>
        )}
        <div className="mt-6 space-y-4">
          {reviews.length === 0 && !user && <p className="text-surface-500">No reviews yet. Sign in to leave one.</p>}
          {reviews.map((r) => (
            <div key={entityId(r)} className="rounded-2xl border border-surface-200 bg-surface-50/50 p-5">
              <div className="flex items-center gap-2">
                <span className="font-medium text-surface-900">{r.name}</span>
                <span className="text-amber-600">★ {r.rating}</span>
              </div>
              <p className="mt-1 text-sm text-surface-600">{r.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16 border-t border-surface-200 pt-16">
          <h2 className="section-heading text-xl">You may also like</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={entityId(p)} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
