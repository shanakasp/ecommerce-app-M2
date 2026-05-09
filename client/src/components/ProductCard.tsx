import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { productCardHoverVariants, productImageVariants, badgeVariants, buttonVariants } from '../utils/animations';
import type { Product } from '../types';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const price = product.price;
  const compareAt = product.compareAtPrice;
  const hasDiscount = compareAt != null && compareAt > price;

  return (
    <article className="group">
      <motion.div 
        className="card card-hover-lift overflow-hidden rounded-2xl border border-surface-200/70 bg-white shadow-soft transition-all duration-300 hover:border-primary-200/40 hover:shadow-premium ring-1 ring-surface-200/30 hover:ring-primary-100/50"
        initial="initial"
        whileHover="hover"
        variants={productCardHoverVariants}
      >
        <Link to={`/products/${product.slug}`} className="block overflow-hidden">
          <div className="aspect-square bg-surface-100/80 relative overflow-hidden">
            {product.image ? (
              <motion.img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                whileHover={{ scale: 1.15, rotate: 2 }}
                transition={{ duration: 0.5 }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-surface-400 bg-gradient-to-br from-surface-50 to-surface-100">
                <svg className="h-20 w-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                </svg>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {hasDiscount && (
                <motion.span 
                  className="badge-sale shadow-lg"
                  initial="hidden"
                  animate="visible"
                  variants={badgeVariants}
                >
                  {Math.round(((compareAt! - price) / compareAt!) * 100)}% OFF
                </motion.span>
              )}
              {product.featured && (
                <motion.span 
                  className="badge-featured shadow-lg"
                  initial="hidden"
                  animate="visible"
                  variants={badgeVariants}
                  transition={{ delay: 0.1 }}
                >
                  Featured
                </motion.span>
              )}
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
              <motion.span 
                className="rounded-full bg-white/95 px-6 py-3 text-sm font-bold text-surface-900 shadow-premium backdrop-blur-sm"
                initial={{ y: 16, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                View Details →
              </motion.span>
            </div>
            <motion.div 
              className="absolute bottom-4 right-4 opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
              initial={{ opacity: 0, y: 8 }}
              whileHover={{ opacity: 1, y: 0 }}
            >
              <motion.button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="rounded-full bg-primary-600 p-3 text-white shadow-lg hover:bg-primary-700 hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
                aria-label="Quick add to cart"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.svg 
                  className="h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </motion.svg>
              </motion.button>
            </motion.div>
          </div>
          <div className="border-t border-surface-100/80 bg-white p-6">
            {product.category && typeof product.category === 'object' && (
              <p className="text-xs font-bold uppercase tracking-wider text-primary-600 mb-2">{product.category.name}</p>
            )}
            <h3 className="font-display text-lg font-bold text-surface-900 leading-snug transition-colors duration-300 group-hover:text-primary-700 line-clamp-2 mb-2">
              {product.name}
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-surface-500 mb-4">{product.description}</p>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-xl font-bold text-surface-900">${price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="text-sm text-surface-400 line-through font-semibold">${compareAt!.toFixed(2)}</span>
              )}
            </div>
          </div>
        </Link>
        <div className="border-t border-surface-100 bg-gradient-to-b from-surface-50/50 to-surface-50/80 px-6 pb-6 pt-4">
          <motion.button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full rounded-xl bg-surface-900 py-3.5 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:bg-surface-800 hover:shadow-premium active:scale-[0.98] hover:-translate-y-0.5"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Add to cart
          </motion.button>
        </div>
      </motion.div>
    </article>
  );
}
