import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getFeaturedProducts, getCategories, getProducts } from '../api/client';
import ProductCard from '../components/ProductCard';
import {
  fadeInUpVariants,
  containerVariants,
  itemVariants,
  heroTitleVariants,
  heroSubtitleVariants,
  heroButtonVariants,
  cardVariants,
  pageTransitionVariants,
} from '../utils/animations';
import type { Product, Category } from '../types';

export default function Home() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      getFeaturedProducts(8),
      getProducts({ limit: 8, sort: '-createdAt', page: 1 }),
      getCategories(),
    ])
      .then(([feat, latestRes, cats]) => {
        setFeatured(Array.isArray(feat) ? feat : []);
        setNewArrivals(latestRes?.products ?? []);
        setCategories(Array.isArray(cats) ? cats : []);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div 
      className="animate-fade-in"
      initial="initial"
      animate="animate"
      variants={pageTransitionVariants}
    >
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface-900 text-white min-h-[90vh] flex flex-col justify-center">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.05)_0%,transparent_35%,transparent_70%,rgba(72,101,134,0.08)_100%),radial-gradient(ellipse_120%_100%_at_20%_-20%,rgba(72,101,134,0.4),transparent_45%),radial-gradient(ellipse_80%_80%_at_85%_70%,rgba(51,78,104,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTR2Mkg0VjMwaDMyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-80" />
        <motion.div 
          className="absolute top-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-primary-400/15 blur-[100px] pointer-events-none" 
          aria-hidden
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-0 w-[380px] h-[380px] rounded-full bg-white/[0.07] blur-[90px] pointer-events-none animation-fill-both" 
          style={{ animationDelay: '2s' }}
          aria-hidden
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden />
        <div className="page-container relative py-28 sm:py-36 lg:py-44">
          <div className="max-w-3xl">
            <motion.div 
              className="flex flex-col gap-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span className="hero-badge w-fit" variants={itemVariants}>
                Welcome to our store
              </motion.span>
              <motion.div 
                className="h-px w-20 rounded-full bg-gradient-to-r from-primary-400/60 to-transparent" 
                aria-hidden
                variants={itemVariants}
              />
            </motion.div>
            <motion.h1 
              className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl xl:text-8xl text-balance leading-[1.06] gradient-text-hero"
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
            >
              Quality products, delivered to you
            </motion.h1>
            <motion.p 
              className="mt-8 text-base sm:text-lg lg:text-xl leading-relaxed text-white/75 max-w-xl font-medium"
              variants={heroSubtitleVariants}
              initial="hidden"
              animate="visible"
            >
              Discover a curated selection with straightforward pricing, secure checkout, and reliable shipping.
            </motion.p>
            
          </div>
        </div>
      </section>

      {/* Red/black promo banner */}
      <section className="page-container -mt-10 relative z-10">
        <motion.div 
          className="relative overflow-hidden rounded-3xl neon-border bg-surface-950/90 shadow-premium backdrop-blur-sm"
          initial="hidden"
          animate="visible"
          variants={fadeInUpVariants}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_20%_30%,rgba(244,63,94,0.35),transparent_55%),linear-gradient(135deg,rgba(225,29,72,0.35),transparent_55%)] opacity-95" aria-hidden />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MDAiIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIwLjA0IiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0wIDQwIEwwIDEwMFYgNDAiLz48cGF0aCBkPSJNMCA4MDAgTDAgMTIwIi8+PC9nPjwvc3ZnPg==')] opacity-30" aria-hidden />
          <div className="relative z-10 px-6 py-7 sm:px-10 sm:py-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <motion.div 
                className="max-w-2xl"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.p className="hero-badge" variants={itemVariants}>Limited time offer</motion.p>
                <motion.h2 
                  className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  variants={itemVariants}
                >
                  Up to 30% off on selected products
                </motion.h2>
                <motion.p 
                  className="mt-3 text-sm sm:text-base text-white/75 font-medium"
                  variants={itemVariants}
                >
                  Use code <span className="font-bold text-white">RED30</span> at checkout. Fast delivery, secure payments.
                </motion.p>
              </motion.div>
              <motion.div 
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-all duration-300 hover:from-red-400 hover:to-red-500 hover:-translate-y-0.5"
                  >
                    Shop now
                    <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-2xl border border-red-500/30 bg-surface-900/70 px-7 py-3.5 text-sm font-bold text-red-300 backdrop-blur-sm transition-all duration-300 hover:bg-surface-900/90 hover:border-red-400"
                  >
                    Ask support
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust bar */}
      <section className="relative border-b border-surface-700/60 bg-gradient-to-b from-surface-950 to-surface-900 py-16 -mt-px">
        <div className="page-container">
          <motion.div 
            className="grid grid-cols-2 gap-6 lg:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: 'truck', title: 'Free shipping', desc: 'On orders over $50' },
              { icon: 'lock', title: 'Secure payment', desc: '100% protected' },
              { icon: 'refresh', title: 'Easy returns', desc: '30-day policy' },
              { icon: 'support', title: 'Support', desc: 'Dedicated help' },
            ].map((item) => (
              <motion.div 
                key={item.icon} 
                className="group flex items-center gap-5 rounded-2xl border border-slate-700/60 bg-surface-950/90 p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40 hover:shadow-glow hover:bg-surface-900 ring-1 ring-transparent hover:ring-red-500/30"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <motion.div 
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/15 to-red-400/10 text-red-300 shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:shadow-md ring-1 ring-red-500/20"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.icon === 'truck' && (
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1h-1m4-1a1 1 0 001-1V7m4 1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-1m-8-1V6a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-1m-8-1z" /></svg>
                  )}
                  {item.icon === 'lock' && (
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  )}
                  {item.icon === 'refresh' && (
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  )}
                  {item.icon === 'support' && (
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  )}
                </motion.div>
                <div>
                  <p className="font-display text-lg font-bold text-white">{item.title}</p>
                  <p className="mt-1 text-sm font-medium text-surface-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="border-b border-surface-800/80 bg-gradient-to-b from-surface-950 to-surface-900 py-18 lg:py-24">
          <div className="page-container">
            <motion.div 
              className="flex items-end justify-between gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.div variants={itemVariants}>
                <div className="section-divider mt-0 mb-3 bg-gradient-to-r from-red-500 via-red-400 to-transparent" aria-hidden />
                <p className="section-label-accent text-surface-300">Categories</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">Shop by category</h2>
                <p className="mt-2 text-sm text-surface-400 font-medium max-w-md">Find what you need by browsing our collections.</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link to="/products" className="hidden text-sm font-semibold text-primary-600 hover:text-primary-700 sm:block transition-all duration-200 hover:translate-x-0.5">View all →</Link>
              </motion.div>
            </motion.div>
            <motion.div 
              className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {categories.map((c) => (
                <motion.div key={c._id} variants={itemVariants}>
                  <Link
                    to={`/category/${c.slug}`}
                    className="group relative overflow-hidden rounded-2xl neon-border bg-surface-950 shadow-premium transition-all duration-300 hover:shadow-glow hover:border-red-500/30 hover:-translate-y-1.5 ring-1 ring-transparent hover:ring-red-500/30 block h-full"
                  >
                    <motion.div 
                      className="aspect-[4/3] bg-slate-900/80 overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    >
                      {c.image ? (
                        <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-100 to-surface-200 text-surface-400">
                          <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                        </div>
                      )}
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 p-5 opacity-0 transition-all duration-300 group-hover:opacity-100"
                      initial={{ y: 8 }}
                      whileHover={{ y: 0 }}
                    >
                      <span className="text-sm font-semibold text-white drop-shadow-lg">Shop now →</span>
                    </motion.div>
                    <div className="relative p-6 border-t border-slate-800">
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-red-300 transition-colors duration-200">{c.name}</h3>
                      <motion.span 
                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-red-300"
                        whileHover={{ gap: 8 }}
                      >
                        Shop now <span aria-hidden>→</span>
                      </motion.span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="page-container py-18 lg:py-24">
        <motion.div 
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <div className="section-divider mt-0 mb-3" aria-hidden />
            <p className="section-label">Featured</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-surface-900 sm:text-3xl lg:text-4xl">Featured products</h2>
            <p className="mt-2 text-sm text-surface-600 font-medium">Hand-picked favorites from our collection.</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link to="/products" className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-all duration-200 hover:translate-x-0.5">View all featured →</Link>
          </motion.div>
        </motion.div>

        {loading && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i} 
                className="card rounded-2xl overflow-hidden"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="aspect-square bg-surface-100" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-3/4 rounded bg-surface-100" />
                  <div className="h-3 w-full rounded bg-surface-100" />
                  <div className="mt-2 h-6 w-20 rounded bg-surface-100" />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {error && (
          <motion.div 
            className="mt-12 rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-red-700">{error}. Ensure the API server is running.</p>
            <Link to="/products" className="mt-4 inline-block text-sm font-medium text-primary-700 hover:underline">Browse products</Link>
          </motion.div>
        )}

        {!loading && !error && featured.length === 0 && (
          <motion.p 
            className="mt-12 text-surface-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No featured products yet. <Link to="/products" className="font-medium text-primary-700 hover:underline">Browse all products</Link>.
          </motion.p>
        )}

        {!loading && !error && featured.length > 0 && (
          <motion.div 
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {featured.map((product) => (
              <motion.div key={product._id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* New arrivals */}
      {!loading && newArrivals.length > 0 && (
        <section className="border-t border-surface-800/80 bg-gradient-to-b from-surface-950 to-surface-900 py-18 lg:py-24">
          <div className="page-container">
            <motion.div 
              className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.div variants={itemVariants}>
                <div className="section-divider mt-0 mb-3 bg-gradient-to-r from-red-500 via-red-400 to-transparent" aria-hidden />
                <p className="section-label text-surface-400">New</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">New arrivals</h2>
                <p className="mt-2 text-sm text-surface-400 font-medium">The latest products added to our store.</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link to="/products" className="text-sm font-semibold text-red-300 hover:text-red-200 transition-all duration-200 hover:translate-x-0.5">View all products →</Link>
              </motion.div>
            </motion.div>
            <motion.div 
              className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {newArrivals.map((product) => (
                <motion.div key={product._id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Promo blocks */}
      <section className="page-container py-18 lg:py-24">
        <motion.div 
          className="grid gap-8 lg:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <Link 
              to="/shipping" 
              className="group relative overflow-hidden rounded-3xl bg-surface-900 px-10 py-16 text-white transition-all duration-300 hover:shadow-premium-hover hover:-translate-y-1.5 ring-1 ring-white/10 block"
            >
              <motion.div 
                className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_70%_10%,rgba(255,255,255,0.1),transparent_50%)] transition-opacity duration-300 group-hover:opacity-100" 
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              <motion.div 
                className="absolute right-0 top-0 w-80 h-80 rounded-full bg-primary-400/15 blur-[100px] translate-x-1/3 -translate-y-1/3"
                whileHover={{ scale: 1.5 }}
                transition={{ duration: 0.7 }}
              />
              <div className="relative z-10">
                <p className="section-label text-white/60">Shipping</p>
                <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl tracking-tight">Free shipping on orders over $50</h3>
                <p className="mt-4 text-sm text-white/70 font-medium">See our shipping & returns policy for details.</p>
                <motion.span 
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-200 group-hover:text-white transition-all duration-200"
                  whileHover={{ gap: 12 }}
                >
                  Learn more <span aria-hidden>→</span>
                </motion.span>
              </div>
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link 
              to="/products" 
              className="group relative overflow-hidden rounded-3xl neon-border bg-surface-950 px-10 py-16 shadow-soft transition-all duration-300 hover:border-red-500/30 hover:shadow-glow hover:-translate-y-1.5 block"
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              <p className="section-label relative z-10 text-red-300">Collection</p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl relative z-10">Shop the full collection</h3>
              <p className="mt-4 text-sm text-surface-400 font-medium relative z-10">Hundreds of products across categories.</p>
              <motion.span 
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-red-300 group-hover:text-white transition-all duration-200 relative z-10"
                whileHover={{ gap: 12 }}
              >
                Shop now <span aria-hidden>→</span>
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Why shop with us */}
      <section className="border-t border-surface-800/80 bg-gradient-to-b from-surface-950 to-surface-900 py-18 lg:py-24">
        <div className="page-container">
          <motion.div 
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <div className="section-divider mx-auto mt-0 mb-3 bg-gradient-to-r from-red-500 via-red-400 to-transparent" aria-hidden />
              <p className="section-label text-surface-400">Why us</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl neon-glow">Why shop with us</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-surface-400 font-medium">We focus on what matters: quality products, clear pricing, and reliable service.</p>
            </motion.div>
          </motion.div>
          <motion.div 
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { title: 'Quality products', text: 'Curated selection with clear descriptions and honest reviews.', icon: 'star' },
              { title: 'Fast delivery', text: 'Orders ship quickly with tracking so you know when to expect your package.', icon: 'truck' },
              { title: 'Secure checkout', text: 'Your payment and data are protected with industry-standard security.', icon: 'shield' },
              { title: 'Expert support', text: 'Our team is here to help with orders, returns, and any questions.', icon: 'chat' },
            ].map((item) => (
              <motion.div 
                key={item.title} 
                className="group rounded-2xl border border-slate-700/70 bg-surface-950/95 p-8 text-center shadow-soft transition-all duration-300 hover:shadow-glow hover:border-red-500/30 hover:-translate-y-1.5 ring-1 ring-transparent hover:ring-red-500/30"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <motion.div 
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/20 to-red-400/10 text-red-300 shadow-inner transition-transform duration-300 group-hover:scale-110 ring-1 ring-red-500/20"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.icon === 'star' && <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>}
                  {item.icon === 'truck' && <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1h-1m4-1a1 1 0 001-1V7m4 1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-1m-8-1z" /></svg>}
                  {item.icon === 'shield' && <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                  {item.icon === 'chat' && <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
                </motion.div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-surface-400 font-medium leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative border-t border-surface-200/80 bg-surface-900 py-20 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_50%_100%,rgba(255,255,255,0.06),transparent)]" />
        <motion.div 
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-primary-400/12 blur-[120px]" 
          aria-hidden
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
        />
        <motion.div 
          className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.p className="section-label text-white/50" variants={itemVariants}>Newsletter</motion.p>
          <motion.h2 
            className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            variants={itemVariants}
          >
            Stay in the loop
          </motion.h2>
          <motion.p 
            className="mt-3 text-sm text-white/60 font-medium"
            variants={itemVariants}
          >
            Get updates on new products, offers, and tips. No spam.
          </motion.p>
          <motion.form 
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center"
            onSubmit={(e) => e.preventDefault()}
            variants={itemVariants}
          >
            <motion.input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full rounded-2xl border-2 border-white/15 bg-white/5 px-6 py-4 text-sm text-white placeholder:text-white/40 focus:border-primary-400/60 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary-500/20 sm:w-80 transition-all duration-200 backdrop-blur-sm"
              whileFocus={{ scale: 1.02, borderColor: 'rgba(59, 130, 246, 0.6)' }}
            />
            <motion.button 
              type="submit" 
              className="rounded-2xl bg-white px-8 py-4 text-sm font-bold text-surface-900 shadow-premium transition-all duration-300 hover:bg-white hover:shadow-premium-hover hover:-translate-y-0.5"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </motion.form>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-surface-800/80 bg-surface-950 py-20 lg:py-24">
        <motion.div 
          className="page-container text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <div className="section-divider mx-auto mt-0 mb-3 bg-gradient-to-r from-red-500 via-red-400 to-transparent" aria-hidden />
            <p className="section-label text-surface-400">Get started</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl neon-glow">Ready to shop?</h2>
            <p className="mt-3 text-sm text-surface-400 font-medium">Browse our full catalog or get in touch if you have questions.</p>
          </motion.div>
          <motion.div 
            className="mt-12 flex flex-wrap justify-center gap-4"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Link 
                to="/products" 
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 px-8 py-4 text-sm font-bold text-white shadow-glow transition-all duration-300 hover:from-red-400 hover:to-red-500 hover:-translate-y-1"
              >
                View all products
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link 
                to="/contact" 
                className="inline-flex rounded-2xl border-2 border-red-500/20 bg-surface-900/70 px-8 py-4 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-surface-900/90 hover:border-red-400/40 hover:-translate-y-0.5"
              >
                Contact us
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </motion.div>
  );
}
