import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getProductById, getCategories, adminGetBrands, adminCreateProduct, adminUpdateProduct } from '../../api/client';
import ImageUploadField from '../../components/admin/ImageUploadField';
import { entityId } from '../../lib/entityId';
import type { Product, Category } from '../../types';
import type { Brand } from '../../api/client';

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id && id !== 'new';
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    compareAtPrice: '',
    image: '',
    category: '',
    brand: '',
    inStock: true,
    featured: false,
  });

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
    adminGetBrands().then(setBrands).catch(() => {});
  }, []);

  useEffect(() => {
    if (!isEdit) {
      setLoading(false);
      return;
    }
    getProductById(id!)
      .then((p) => {
        const catObj = typeof p.category === 'object' && p.category ? p.category : null;
        const catId = catObj ? entityId(catObj as { id?: string; _id?: string }) : (p.category as string) ?? '';
        const brandObj = typeof p.brand === 'object' && p.brand ? p.brand : null;
        const brandId = brandObj ? entityId(brandObj as { id?: string; _id?: string }) : (p.brand as string) ?? '';
        setForm({
          name: p.name ?? '',
          slug: p.slug ?? '',
          description: p.description ?? '',
          price: String(p.price ?? ''),
          compareAtPrice: p.compareAtPrice != null ? String(p.compareAtPrice) : '',
          image: p.image ?? '',
          category: catId,
          brand: brandId,
          inStock: p.inStock ?? true,
          featured: p.featured ?? false,
        });
      })
      .catch(() => setError('Product not found'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug || undefined,
        description: form.description,
        price: parseFloat(form.price) || 0,
        compareAtPrice: form.compareAtPrice ? parseFloat(form.compareAtPrice) : undefined,
        image: form.image || undefined,
        category: form.category || undefined,
        brand: form.brand || undefined,
        inStock: form.inStock,
        featured: form.featured,
      };
      if (isEdit) {
        await adminUpdateProduct(id!, payload);
      } else {
        await adminCreateProduct(payload);
      }
      navigate('/admin/products');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/products" className="text-surface-500 hover:text-surface-700">← Products</Link>
        <h1 className="font-display text-2xl font-bold text-surface-900">{isEdit ? 'Edit product' : 'New product'}</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div>
          <label className="block text-sm font-medium text-surface-700">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="input mt-1 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Slug</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            className="input mt-1 w-full"
            placeholder="Auto from name if empty"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700">Description *</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="input mt-1 w-full"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700">Price *</label>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              className="input mt-1 w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700">Compare at price</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.compareAtPrice}
              onChange={(e) => setForm((f) => ({ ...f, compareAtPrice: e.target.value }))}
              className="input mt-1 w-full"
            />
          </div>
        </div>
        <ImageUploadField
          label="Image"
          value={form.image}
          onChange={(url) => setForm((f) => ({ ...f, image: url }))}
          onError={setError}
          placeholder="https://… or upload from computer"
        />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700">Category</label>
            <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="input mt-1 w-full">
              <option value="">None</option>
              {categories.map((c) => <option key={entityId(c)} value={entityId(c)}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700">Brand</label>
            <select value={form.brand} onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))} className="input mt-1 w-full">
              <option value="">None</option>
              {brands.map((b) => <option key={entityId(b)} value={entityId(b)}>{b.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => setForm((f) => ({ ...f, inStock: e.target.checked }))}
              className="rounded border-surface-300"
            />
            <span className="text-sm text-surface-700">In stock</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              className="rounded border-surface-300"
            />
            <span className="text-sm text-surface-700">Featured</span>
          </label>
        </div>
        <div className="flex gap-3 pt-4">
          <button type="submit" disabled={saving} className="btn-primary rounded-xl px-4 py-2.5">
            {saving ? 'Saving…' : isEdit ? 'Update' : 'Create'}
          </button>
          <Link to="/admin/products" className="rounded-xl border border-surface-200 px-4 py-2.5 text-sm font-medium hover:bg-surface-50">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
