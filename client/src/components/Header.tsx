import { useState, useEffect, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getCategories } from '../api/client';
import { menuVariants, menuItemVariants, buttonVariants } from '../utils/animations';
import type { Category } from '../types';

export default function Header() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [accountOpen, setAccountOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-surface-700/60 bg-surface-950/80 shadow-soft backdrop-blur-xl transition-all duration-300 animate-slide-down">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/80 to-transparent" aria-hidden />
      <div className="page-container">
        <div className="flex h-18 items-center justify-between gap-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]">
            <motion.span 
              className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Royal Focus
            </motion.span>
          </Link>

          <form onSubmit={handleSearch} className="hidden flex-1 max-w-md mx-6 lg:mx-10 lg:block">
            <div className="relative group">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 group-focus-within:text-primary-400 transition-colors duration-200">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </span>
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-surface-800 bg-surface-900/60 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 transition-all duration-200 focus:border-primary-500 focus:bg-surface-900/80 focus:outline-none focus:ring-2 focus:ring-primary-500/25"
              />
            </div>
          </form>

          <nav className="flex items-center gap-0.5 shrink-0">
            <div className="relative hidden lg:block">
              <motion.button
                type="button"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
                className="flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-surface-300 hover:text-white hover:bg-surface-900/50 transition-colors duration-200"
                whileHover={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
              >
                Categories
                <motion.svg 
                  className="h-4 w-4 text-surface-400"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ rotate: categoriesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </motion.button>
              {categoriesOpen && categories.length > 0 && (
                <motion.div
                  className="absolute left-0 top-full mt-1.5 w-56 rounded-xl border border-surface-800/90 bg-surface-950/95 py-2 shadow-lg z-50 overflow-hidden"
                  onMouseEnter={() => setCategoriesOpen(true)}
                  onMouseLeave={() => setCategoriesOpen(false)}
                  initial="hidden"
                  animate="visible"
                  variants={menuVariants}
                >
                  <motion.div variants={menuItemVariants}>
                    <Link to="/products" className="block px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-surface-900/70 transition-colors duration-150" onClick={() => setCategoriesOpen(false)}>
                      All products
                    </Link>
                  </motion.div>
                  {categories.map((c) => (
                    <motion.div key={c._id} variants={menuItemVariants}>
                      <Link to={`/category/${c.slug}`} className="block px-4 py-2.5 text-sm text-surface-300 hover:bg-surface-900/70 hover:text-white transition-colors duration-150" onClick={() => setCategoriesOpen(false)}>
                        {c.name}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            <Link to="/products" className="hidden sm:inline-flex rounded-lg px-4 py-2.5 text-sm font-semibold text-surface-300 hover:text-white hover:bg-surface-900/50 transition-colors duration-200">Products</Link>
            <Link to="/about" className="hidden md:inline-flex rounded-lg px-3 py-2.5 text-sm font-medium text-surface-300 hover:text-white hover:bg-surface-900/50 transition-colors duration-200">About</Link>
            <Link to="/contact" className="hidden md:inline-flex rounded-lg px-3 py-2.5 text-sm font-medium text-surface-300 hover:text-white hover:bg-surface-900/50 transition-colors duration-200">Contact</Link>

            {user && (
              <Link to="/wishlist" className="rounded-lg p-2.5 text-surface-400 hover:bg-surface-900/50 hover:text-white transition-colors duration-200" aria-label="Wishlist">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </Link>
            )}

            <Link to="/cart" className="relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-surface-300 hover:bg-surface-900/50 hover:text-white transition-colors duration-200">
              <motion.svg 
                className="h-5 w-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </motion.svg>
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <motion.span 
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-600 px-1.5 text-[10px] font-bold text-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={itemCount}
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </motion.span>
              )}
            </Link>

            <div className="relative ml-1">
              {user ? (
                <>
                  <motion.button
                    type="button"
                    onClick={() => { setAccountOpen(!accountOpen); setShopOpen(false); }}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-surface-300 hover:bg-surface-900/50 hover:text-white transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="hidden sm:inline max-w-[100px] truncate">{user.name?.split(' ')[0]}</span>
                    <motion.span 
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700"
                      whileHover={{ scale: 1.1 }}
                    >
                      {(user.name?.[0] ?? 'U').toUpperCase()}
                    </motion.span>
                  </motion.button>
                  {accountOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setAccountOpen(false)} />
                      <motion.div 
                        className="absolute right-0 top-full mt-1.5 w-52 rounded-xl border border-surface-800 bg-surface-950 py-2 shadow-lg z-50 overflow-hidden"
                        initial="hidden"
                        animate="visible"
                        variants={menuVariants}
                      >
                        <motion.div variants={menuItemVariants}>
                          <Link to="/account" className="block px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-surface-900/70 transition-colors duration-150" onClick={() => setAccountOpen(false)}>Account</Link>
                        </motion.div>
                        <motion.div variants={menuItemVariants}>
                          <Link to="/account/orders" className="block px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-surface-900/70 transition-colors duration-150" onClick={() => setAccountOpen(false)}>Orders</Link>
                        </motion.div>
                        {user.role === 'admin' && (
                          <motion.div variants={menuItemVariants}>
                            <Link to="/admin" className="block px-4 py-2.5 text-sm font-semibold text-primary-300 hover:bg-primary-500/15 transition-colors duration-150" onClick={() => setAccountOpen(false)}>Admin</Link>
                          </motion.div>
                        )}
                        <motion.button 
                          type="button" 
                          onClick={() => { logout(); setAccountOpen(false); navigate('/'); }}
                          className="block w-full px-4 py-2.5 text-left text-sm font-medium text-white/90 hover:bg-surface-900/70 transition-colors duration-150"
                          variants={menuItemVariants}
                          whileHover={{ paddingLeft: '1.25rem' }}
                        >
                          Sign out
                        </motion.button>
                      </motion.div>
                    </>
                  )}
                </>
              ) : (
                <Link to="/login" className="inline-flex rounded-lg px-4 py-2.5 text-sm font-semibold text-surface-300 hover:bg-surface-900/50 hover:text-white transition-colors duration-200">
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </div>

        <div className="flex gap-2 pb-3 lg:hidden">
          <form onSubmit={handleSearch} className="flex flex-1 gap-2">
            <input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-surface-800 bg-surface-900/60 px-4 py-2.5 text-sm text-white placeholder:text-white/40 transition-all duration-200 focus:border-primary-500 focus:bg-surface-900/80 focus:outline-none focus:ring-2 focus:ring-primary-500/25"
            />
            <button type="submit" className="btn-primary shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold">Search</button>
          </form>
        </div>
      </div>

      <div className="lg:hidden border-t border-surface-700/70">
        <motion.button 
          type="button" 
          onClick={() => { setShopOpen(!shopOpen); setAccountOpen(false); }} 
          className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold text-surface-300 bg-surface-900/30 hover:bg-surface-900/50 transition-colors duration-200"
          whileHover={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
        >
          Shop by category
          <motion.svg 
            className="h-4 w-4 text-surface-400"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            animate={{ rotate: shopOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </motion.svg>
        </motion.button>
        {shopOpen && (
          <motion.div 
            className="border-t border-surface-800 bg-surface-950 px-4 py-3"
            initial="hidden"
            animate="visible"
            variants={menuVariants}
          >
            <motion.div variants={menuItemVariants}>
              <Link to="/products" className="block py-2.5 text-sm font-medium text-white/90 hover:bg-surface-900/70 hover:text-primary-200 transition-colors duration-150" onClick={() => setShopOpen(false)}>All products</Link>
            </motion.div>
            {categories.map((c) => (
              <motion.div key={c._id} variants={menuItemVariants}>
                <Link to={`/category/${c.slug}`} className="block py-2.5 text-sm text-surface-300 hover:bg-surface-900/70 hover:text-white transition-colors duration-150" onClick={() => setShopOpen(false)}>{c.name}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
}
