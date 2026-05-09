import { useState, FormEvent, ChangeEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../api/client';
import { entityId } from '../lib/entityId';
import type { ShippingAddressForm } from '../types';

const initialAddress: ShippingAddressForm = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
};

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [address, setAddress] = useState<ShippingAddressForm>(initialAddress);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const orderItems = items.map((i) => ({
        product: entityId(i.product),
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.image,
      }));
      if (orderItems.some((row) => !row.product)) {
        setError('Your cart has invalid items. Clear the cart and add products again.');
        setLoading(false);
        return;
      }
      const order = await createOrder({
        items: orderItems,
        subtotal,
        shipping,
        tax,
        shippingAddress: address,
      });
      clearCart();
      navigate(`/order/${order.orderId}`);
    } catch (err) {
      setError((err as Error).message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-surface-900">Your cart is empty</h1>
        <Link to="/products" className="btn-primary mt-6 inline-block rounded-xl px-6 py-3">
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <h1 className="font-display text-3xl font-bold text-surface-900">Checkout</h1>
      <p className="mt-1 text-surface-600">Enter your shipping details.</p>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-surface-900">Shipping address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-surface-700">Full name</label>
                <input
                  type="text"
                  name="fullName"
                  value={address.fullName}
                  onChange={handleChange}
                  required
                  className="input mt-1"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-surface-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={address.email}
                  onChange={handleChange}
                  required
                  className="input mt-1"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-surface-700">Address</label>
                <input
                  type="text"
                  name="address"
                  value={address.address}
                  onChange={handleChange}
                  required
                  className="input mt-1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">City</label>
                <input
                  type="text"
                  name="city"
                  value={address.city}
                  onChange={handleChange}
                  required
                  className="input mt-1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700">Postal code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={address.postalCode}
                  onChange={handleChange}
                  required
                  className="input mt-1"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-surface-700">Country</label>
                <input
                  type="text"
                  name="country"
                  value={address.country}
                  onChange={handleChange}
                  required
                  className="input mt-1"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card sticky top-24 p-6">
            <h2 className="font-semibold text-surface-900">Order summary</h2>
            <ul className="mt-4 space-y-2 border-b border-surface-200 pb-4">
              {items.map((item) => (
                <li key={entityId(item.product)} className="flex justify-between text-sm">
                  <span className="text-surface-600">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 pt-4 text-sm">
              <div className="flex justify-between text-surface-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-surface-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-surface-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-surface-200 pt-4 text-base font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            {error && (
              <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-6 w-full rounded-xl py-3 disabled:opacity-60"
            >
              {loading ? 'Placing order…' : 'Place order'}
            </button>
            <Link to="/cart" className="btn-ghost mt-4 block w-full text-center">
              Back to cart
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
