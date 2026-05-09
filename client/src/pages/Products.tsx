import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getProducts, getCategories } from '../api/client';
import ProductCard from '../components/ProductCard';
import { pageTransitionVariants, fadeInUpVariants, containerVariants, itemVariants } from '../utils/animations';
import type { PaginatedProducts, Category } from '../types';

export default function Products() {
  const [data, setData] = useState<PaginatedProducts>({ products: [], total: 0, page: 1, pages: 0 });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);

  const fetchProducts = (params: Record<string, string> = {}, pageNum = 1) => {
    setLoading(true);
    getProducts({ page: pageNum, limit: 12, sort, ...params })
      .then(setData)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    const params: Record<string, string> = {};
    if (category) params.category = category;
    if (search) params.search = search;
    fetchProducts(params, page);
  }, [category, search, sort, page]);

  const sortOptions = [
    { value: '-createdAt', label: 'Newest' },
    { value: 'createdAt', label: 'Oldest' },
    { value: 'price', label: 'Price: low to high' },
    { value: '-price', label: 'Price: high to low' },
    { value: 'name', label: 'Name A–Z' },
    { value: '-name', label: 'Name Z–A' },
  ];

  return (
    <motion.div 
      className="min-h-screen"
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero header */}
      <motion.section 
        className="relative overflow-hidden border-b border-surface-200/80 bg-surface-900 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.06),transparent)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTR2Mkg0VjMwaDMyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-60" />
        <div className="page-container relative py-12 lg:py-16">
          <motion.p 
            className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Catalog
          </motion.p>
          <motion.h1 
            className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            All products
          </motion.h1>
          <motion.p 
            className="mt-3 max-w-xl text-base text-white/80 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {!loading && !error ? (
              <>
                <span className="font-bold text-white">{data.total}</span>
                {` product${data.total !== 1 ? 's' : ''} in our collection`}
              </>
            ) : (
              'Discover our full range. Filter by category or search to find what you need.'
            )}
          </motion.p>
        </div>
      </motion.section>

      {/* Category pills - quick filter */}
      {categories.length > 0 && (
        <motion.section 
          className="border-b border-surface-200/80 bg-white"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="page-container py-4">
            <motion.div 
              className="flex flex-wrap items-center gap-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-surface-500">Shop by:</span>
              <motion.button
                type="button"
                onClick={() => { setCategory(''); setPage(1); }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  !category
                    ? 'bg-surface-900 text-white shadow-md'
                    : 'bg-surface-100 text-surface-600 hover:bg-surface-200 hover:text-surface-900'
                }`}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                All
              </motion.button>
              {categories.map((c) => (
                <motion.button
                  key={c._id}
                  type="button"
                  onClick={() => { setCategory(c._id); setPage(1); }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    category === c._id
                      ? 'bg-surface-900 text-white shadow-md'
                      : 'bg-surface-100 text-surface-600 hover:bg-surface-200 hover:text-surface-900'
                  }`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {c.name}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </motion.section>
      )}

      <div className="page-container py-8 lg:py-10">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Filters sidebar */}
          <aside className="lg:w-80 shrink-0">
            <div className="min-h-[420px] overflow-hidden rounded-2xl border border-surface-200/80 bg-white shadow-lg lg:sticky lg:top-24 lg:min-h-[480px]">
              {/* Filters header */}
              <div className="border-b border-surface-200 bg-gradient-to-r from-surface-50 to-white px-6 py-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-900 text-white shadow-md">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-surface-400">Refine results</h2>
                    <p className="text-xs font-medium text-surface-500">Search, filter & sort</p>
                  </div>
                </div>
              </div>

              <div className="p-6 pb-8 space-y-7">
                {/* Search */}
                <div className="rounded-xl border border-surface-200/80 bg-surface-50/50 p-5 transition-colors focus-within:border-surface-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-surface-200/80">
                  <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-surface-600">
                    <svg className="h-4 w-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    Search
                  </label>
                  <div className="relative">
                    <input
                      type="search"
                      placeholder="Product name, keyword..."
                      value={search}
                      onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                      className="w-full rounded-lg border border-surface-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-surface-900 placeholder-surface-400 outline-none transition focus:border-surface-400 focus:ring-2 focus:ring-surface-200"
                    />
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </span>
                  </div>
                </div>

                {/* Category */}
                <div className="rounded-xl border border-surface-200/80 bg-surface-50/50 p-5 transition-colors focus-within:bg-white focus-within:ring-2 focus-within:ring-surface-200/80">
                  <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-surface-600">
                    <svg className="h-4 w-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => { setCategory(e.target.value); setPage(1); }}
                    className="w-full appearance-none rounded-lg border border-surface-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-surface-800 outline-none transition focus:border-surface-400 focus:ring-2 focus:ring-surface-200 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%2371717a%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3D')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat"
                  >
                    <option value="">All categories</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {/* Sort */}
                <div className="rounded-xl border border-surface-200/80 bg-surface-50/50 p-5 transition-colors focus-within:bg-white focus-within:ring-2 focus-within:ring-surface-200/80">
                  <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-surface-600">
                    <svg className="h-4 w-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" /></svg>
                    Sort by
                  </label>
                  <select
                    value={sort}
                    onChange={(e) => { setSort(e.target.value); setPage(1); }}
                    className="w-full appearance-none rounded-lg border border-surface-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-surface-800 outline-none transition focus:border-surface-400 focus:ring-2 focus:ring-surface-200 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%2371717a%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3D')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                {(search || category) && (
                  <button
                    type="button"
                    onClick={() => { setSearch(''); setCategory(''); setPage(1); }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-surface-200 bg-white py-4 text-sm font-bold text-surface-700 transition-all hover:border-surface-300 hover:bg-surface-50 hover:shadow-md"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear all filters
                  </button>
                )}
              </div>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center">
                <p className="font-medium text-red-700">{error}</p>
                <p className="mt-1 text-sm text-red-600">Ensure the API server is running.</p>
              </div>
            )}

            {loading && (
              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="rounded-2xl border border-surface-200/80 bg-white overflow-hidden shadow-sm">
                    <div className="aspect-square bg-gradient-to-br from-surface-100 to-surface-200/80 animate-pulse" />
                    <div className="space-y-4 border-t border-surface-100 p-5">
                      <div className="h-4 w-2/3 rounded-lg bg-surface-100 animate-pulse" />
                      <div className="h-3 w-full rounded bg-surface-100/80 animate-pulse" />
                      <div className="h-3 w-4/5 rounded bg-surface-100/80 animate-pulse" />
                      <div className="mt-4 flex gap-2">
                        <div className="h-7 w-20 rounded-lg bg-surface-100 animate-pulse" />
                        <div className="h-7 w-16 rounded-lg bg-surface-100/80 animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && !error && data.products.length === 0 && (
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-surface-200/80 bg-gradient-to-b from-surface-50 to-white py-24 text-center shadow-inner">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(0,0,0,0.02),transparent)]" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-surface-100 text-surface-400 shadow-inner">
                  <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                </div>
                <h3 className="relative mt-8 font-display text-xl font-bold text-surface-900">No products found</h3>
                <p className="relative mt-3 max-w-sm text-surface-600 font-medium">Try a different search term or category.</p>
                <button
                  type="button"
                  onClick={() => { setSearch(''); setCategory(''); setPage(1); }}
                  className="relative mt-8 rounded-2xl bg-surface-900 px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-surface-800 hover:shadow-xl hover:-translate-y-0.5"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {!loading && !error && data.products.length > 0 && (
              <>
                {/* Results toolbar */}
                <motion.div 
                  className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface-200/80 bg-white px-5 py-4 shadow-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-sm font-medium text-surface-600">
                    <span className="font-bold text-surface-900">{data.products.length}</span>
                    {data.total > data.products.length && ` of ${data.total}`} products
                    {data.pages > 1 && (
                      <span className="ml-2 text-surface-500">
                        · Page <span className="font-semibold text-surface-800">{page}</span> of {data.pages}
                      </span>
                    )}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-surface-500">Sort:</span>
                    <select
                      value={sort}
                      onChange={(e) => { setSort(e.target.value); setPage(1); }}
                      className="rounded-xl border border-surface-200 bg-surface-50/80 px-4 py-2.5 text-sm font-semibold text-surface-800 focus:border-surface-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-surface-200"
                    >
                      {sortOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                </motion.div>
                <motion.div 
                  className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {data.products.map((product) => (
                    <motion.div key={product._id} variants={itemVariants}>
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </motion.div>
                {data.pages > 1 && (
                  <motion.nav 
                    className="mt-16 flex flex-wrap items-center justify-center gap-2" 
                    aria-label="Pagination"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page <= 1}
                      className="flex h-12 min-w-[7rem] items-center justify-center gap-2 rounded-2xl border-2 border-surface-200 bg-white px-5 text-sm font-bold text-surface-700 transition-all hover:border-surface-300 hover:bg-surface-50 hover:shadow-md disabled:pointer-events-none disabled:opacity-50"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                      Previous
                    </motion.button>
                    <motion.span 
                      className="flex h-12 items-center rounded-2xl bg-surface-100 px-6 text-sm font-bold text-surface-800"
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                    >
                      {page} / {data.pages}
                    </motion.span>
                    <motion.button
                      type="button"
                      onClick={() => setPage((p) => Math.min(data.pages, p + 1))}
                      disabled={page >= data.pages}
                      className="flex h-12 min-w-[7rem] items-center justify-center gap-2 rounded-2xl border-2 border-surface-200 bg-white px-5 text-sm font-bold text-surface-700 transition-all hover:border-surface-300 hover:bg-surface-50 hover:shadow-md disabled:pointer-events-none disabled:opacity-50"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Next
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </motion.button>
                  </motion.nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
