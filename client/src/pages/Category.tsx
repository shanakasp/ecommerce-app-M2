import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategories, getProducts } from '../api/client';
import ProductCard from '../components/ProductCard';
import { entityId } from '../lib/entityId';
import type { Category as CategoryType, PaginatedProducts } from '../types';

export default function Category() {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<CategoryType | null>(null);
  const [data, setData] = useState<PaginatedProducts>({ products: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    getCategories().then((list) => {
      const cat = list.find((c) => c.slug === slug);
      setCategory(cat ?? null);
      if (!cat) {
        setLoading(false);
        return;
      }
      getProducts({ category: entityId(cat), page: 1, limit: 24 })
        .then(setData)
        .finally(() => setLoading(false));
    }).catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="page-container py-12">
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="page-container py-20 text-center">
        <p className="text-surface-600">Category not found.</p>
        <Link to="/products" className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium">Browse all products</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="border-b border-surface-200 bg-white">
        <div className="page-container py-12 lg:py-16">
          <nav className="mb-4 text-sm text-surface-500">
            <Link to="/" className="hover:text-primary-600">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-primary-600">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-surface-900">{category.name}</span>
          </nav>
          <h1 className="section-heading">{category.name}</h1>
          <p className="section-subheading">{data.total} product{data.total !== 1 ? 's' : ''} in this category.</p>
          <div className="mt-6">
            <Link to="/products" className="text-sm font-medium text-primary-600 hover:text-primary-700">View all products →</Link>
          </div>
        </div>
      </section>

      <div className="page-container py-10 lg:py-12">
        {data.products.length === 0 ? (
          <div className="card-elevated py-16 text-center">
            <p className="text-surface-600">No products in this category yet.</p>
            <Link to="/products" className="btn-primary mt-4 inline-block">Browse all products</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.products.map((product) => (
              <ProductCard key={entityId(product)} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
