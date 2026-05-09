import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { entityId } from '../lib/entityId';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div className="page-container py-20 animate-fade-in">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="section-heading">Your cart is empty</h1>
          <p className="mt-2 text-surface-600">Add items from the shop to get started.</p>
          <Link to="/products" className="btn-primary mt-8 inline-flex rounded-xl px-8 py-3.5">
            Shop products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container py-8 lg:py-12 animate-fade-in">
      <h1 className="section-heading">Shopping cart</h1>
      <p className="section-subheading">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>

      <div className="mt-10 space-y-6">
        {items.map((item) => {
          const product = item.product;
          if (!product) return null;
          const pid = entityId(product);
          return (
            <div
              key={pid}
              className="card-elevated flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-surface-100">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-surface-400">
                    <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  to={`/products/${product.slug}`}
                  className="font-medium text-surface-900 hover:text-primary-600"
                >
                  {product.name}
                </Link>
                <p className="mt-0.5 text-sm text-surface-500">${product.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-surface-300">
                  <button
                    type="button"
                    onClick={() => updateQuantity(pid, item.quantity - 1)}
                    className="flex h-10 w-10 items-center justify-center text-surface-600 hover:bg-surface-100"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(pid, item.quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center text-surface-600 hover:bg-surface-100"
                  >
                    +
                  </button>
                </div>
                <p className="w-20 text-right font-medium">
                  ${(product.price * item.quantity).toFixed(2)}
                </p>
                <button
                  type="button"
                  onClick={() => removeFromCart(pid)}
                  className="text-surface-400 hover:text-red-600"
                  aria-label="Remove"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-end gap-4 sm:flex-row sm:justify-between">
        <Link to="/products" className="btn-ghost order-2 sm:order-1">
          Continue shopping
        </Link>
        <div className="card-elevated order-1 w-full max-w-sm px-6 py-5 sm:order-2">
          <div className="flex justify-between text-surface-600">
            <span>Subtotal</span>
            <span className="font-bold text-surface-900 text-lg">${subtotal.toFixed(2)}</span>
          </div>
          <p className="mt-2 text-xs text-surface-500">Shipping and tax calculated at checkout. Free shipping on orders over $50.</p>
          <Link to="/checkout" className="btn-primary mt-5 w-full rounded-xl py-3.5">
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
