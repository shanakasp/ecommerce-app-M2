import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { getMe, deleteAddress } from '../../api/client';
import type { User, Address } from '../../types';

export default function Addresses() {
  const { user } = useOutletContext<{ user: User }>();
  const [addresses, setAddresses] = useState<Address[]>(user?.addresses ?? []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getMe()
      .then((u) => setAddresses(u.addresses ?? []))
      .catch(() => {});
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this address?')) return;
    try {
      await deleteAddress(id);
      setAddresses((prev) => prev.filter((a) => a._id !== id));
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold text-surface-900">Saved addresses</h2>
      <p className="mt-1 text-sm text-surface-600">Manage your shipping addresses.</p>
      <div className="mt-6 space-y-4">
        {addresses.length === 0 && (
          <p className="text-surface-500">No saved addresses. Add one when you checkout.</p>
        )}
        {addresses.map((addr) => (
          <div key={addr._id} className="flex items-start justify-between rounded-xl border border-surface-200 p-4">
            <div>
              <p className="font-medium text-surface-900">{addr.fullName}</p>
              <p className="text-sm text-surface-600">{addr.address}, {addr.city}, {addr.postalCode}, {addr.country}</p>
              {addr.isDefault && (
                <span className="mt-1 inline-block text-xs font-medium text-primary-600">Default</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleDelete(addr._id)}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
