import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const price = product.price;
  const compareAt = product.compareAtPrice;
  const hasDiscount = compareAt != null && compareAt > price;

  return (
    <article className="group">
      <div className="card card-hover-lift overflow-hidden rounded-2xl border border-surface-200/70 bg-white shadow-soft transition-all duration-300 hover:border-primary-200/40 hover:shadow-premium ring-1 ring-surface-200/30 hover:ring-primary-100/50">
        <Link to={`/products/${product.slug}`} className="block overflow-hidden">
          <div className="aspect-square bg-surface-100/80 relative overflow-hidden">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-surface-400">
                <svg className="h-20 w-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                </svg>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {hasDiscount && <span className="badge-sale shadow-sm">Sale</span>}
              {product.featured && <span className="badge-new shadow-sm">Featured</span>}
            </div>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-2 rounded-full bg-white/95 px-5 py-2.5 text-xs font-bold text-surface-900 shadow-premium opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 backdrop-blur-sm">
              View product
            </span>
          </div>
          <div className="border-t border-surface-100/80 bg-white p-6">
            {product.category && typeof product.category === 'object' && (
              <p className="text-xs font-bold uppercase tracking-wider text-primary-600">{product.category.name}</p>
            )}
            <h3 className="mt-2 font-display text-lg font-bold text-surface-900 leading-snug transition-colors duration-200 group-hover:text-primary-700 line-clamp-2">
              {product.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-surface-500">{product.description}</p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-xl font-bold text-surface-900">${price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="text-sm text-surface-400 line-through font-semibold">${compareAt!.toFixed(2)}</span>
              )}
            </div>
          </div>
        </Link>
        <div className="border-t border-surface-100 bg-gradient-to-b from-surface-50/50 to-surface-50/80 px-6 pb-6 pt-4">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full rounded-xl bg-surface-900 py-3.5 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:bg-surface-800 hover:shadow-premium active:scale-[0.98]"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
