import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants, fadeInUpVariants } from '../utils/animations';

const shopLinks = [
  { to: '/products', label: 'Products' },
  { to: '/cart', label: 'Cart' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/about', label: 'About us' },
];

const companyLinks = [
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
  { to: '/shipping', label: 'Shipping & returns' },
];

const legalLinks = [
  { to: '/privacy', label: 'Privacy policy' },
  { to: '/terms', label: 'Terms of service' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative border-t border-primary-500/25 bg-gradient-to-b from-surface-900 to-surface-950 text-surface-300 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none" />
      <div className="page-container relative py-16 lg:py-20">
        <motion.div 
          className="grid gap-12 lg:grid-cols-12 lg:gap-x-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="lg:col-span-5" variants={itemVariants}>
            <Link to="/" className="font-display text-xl font-extrabold tracking-tight text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] inline-block sm:text-2xl">Royal Focus</Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-surface-400 font-medium">
              Quality products, reliable delivery, and straightforward customer service. We focus on what matters.
            </p>
            <motion.div 
              className="mt-8 flex gap-3"
              variants={containerVariants}
            >
              {[
                { href: 'https://facebook.com/', label: 'Facebook', icon: 'facebook' },
                { href: 'https://twitter.com/', label: 'Twitter', icon: 'twitter' },
                { href: 'https://instagram.com/', label: 'Instagram', icon: 'instagram' },
              ].map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-surface-400 transition-all duration-300 hover:bg-primary-500 hover:border-primary-500 hover:text-white"
                  aria-label={social.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon === 'facebook' && (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                  )}
                  {social.icon === 'twitter' && (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                  )}
                  {social.icon === 'instagram' && (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0z" /></svg>
                  )}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">Shop</h3>
            <ul className="mt-4 space-y-2.5">
              {shopLinks.map(({ to, label }) => (
                <motion.li key={to} whileHover={{ x: 4 }}>
                  <Link to={to} className="text-sm font-medium text-surface-400 hover:text-primary-200 transition-all duration-200 inline-block">{label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map(({ to, label }) => (
                <motion.li key={to} whileHover={{ x: 4 }}>
                  <Link to={to} className="text-sm font-medium text-surface-400 hover:text-primary-200 transition-all duration-200 inline-block">{label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map(({ to, label }) => (
                <motion.li key={to} whileHover={{ x: 4 }}>
                  <Link to={to} className="text-sm font-medium text-surface-400 hover:text-primary-200 transition-all duration-200 inline-block">{label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="lg:col-span-1 flex items-end justify-end" variants={itemVariants}>
            <motion.button
              onClick={scrollToTop}
              className="scroll-to-top-btn flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all duration-300 group"
              aria-label="Scroll to top"
              title="Back to top"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.svg 
                className="h-6 w-6 text-red-400 group-hover:text-white transition-colors duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19V5m-7 7l7-7 7 7" />
              </motion.svg>
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="mt-14 pt-8 border-t border-surface-700/80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-surface-500 sm:justify-between">
            <p>© {new Date().getFullYear()} Store. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                Secure payments
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                Free shipping over $50
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
