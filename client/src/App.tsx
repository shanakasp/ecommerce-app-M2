import { useEffect, useRef } from 'react';
import AnimatedCursor from 'react-animated-cursor';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Category from './pages/Category';
import Search from './pages/Search';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import Profile from './pages/account/Profile';
import OrderHistory from './pages/account/OrderHistory';
import Addresses from './pages/account/Addresses';
import Wishlist from './pages/Wishlist';
import ContentPage from './pages/ContentPage';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/AdminProducts';
import ProductForm from './pages/admin/ProductForm';
import AdminCategories from './pages/admin/AdminCategories';
import CategoryForm from './pages/admin/CategoryForm';
import AdminOrders from './pages/admin/AdminOrders';
import OrderDetail from './pages/admin/OrderDetail';
import AdminUsers from './pages/admin/AdminUsers';
import AdminReviews from './pages/admin/AdminReviews';
import AdminContent from './pages/admin/AdminContent';
import ContentForm from './pages/admin/ContentForm';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminReports from './pages/admin/AdminReports';
import AdminInvoices from './pages/admin/AdminInvoices';
import InvoiceView from './pages/admin/InvoiceView';
import AdminReturns from './pages/admin/AdminReturns';
import AdminSettings from './pages/admin/AdminSettings';
import AdminShipping from './pages/admin/AdminShipping';
import AdminLogin from './pages/admin/AdminLogin';
import AdminRegister from './pages/admin/AdminRegister';

function SparkleTrail() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createSparkle = (x: number, y: number) => {
      const count = 3;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('div');
        const size = Math.random() * 6 + 3;
        const angle = Math.random() * 360;
        const distance = Math.random() * 30 + 10;
        const duration = Math.random() * 500 + 400;
        const shapes = ['50%', '0%', '30%'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];

        spark.style.cssText = `
          position: fixed;
          left: ${x}px;
          top: ${y}px;
          width: ${size}px;
          height: ${size}px;
          border-radius: ${shape};
          background: ${Math.random() > 0.5 ? 'rgba(255, 0, 0, 0.9)' : 'rgba(255, 80, 80, 0.7)'};
          box-shadow: 0 0 ${size * 2}px rgba(255, 0, 0, 0.8), 0 0 ${size * 4}px rgba(255, 0, 0, 0.4);
          pointer-events: none;
          z-index: 99998;
          transform: translate(-50%, -50%);
          transition: transform ${duration}ms ease-out, opacity ${duration}ms ease-out;
        `;

        container.appendChild(spark);

        requestAnimationFrame(() => {
          spark.style.transform = `translate(calc(-50% + ${Math.cos((angle * Math.PI) / 180) * distance}px), calc(-50% + ${Math.sin((angle * Math.PI) / 180) * distance}px)) scale(0)`;
          spark.style.opacity = '0';
        });

        setTimeout(() => spark.remove(), duration);
      }
    };

    let lastTime = 0;

    const onPointerMove = (e: PointerEvent) => {
      const now = Date.now();
      if (now - lastTime < 30) return;
      lastTime = now;
      createSparkle(e.clientX, e.clientY);
    };

    const resetSparkles = () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      lastTime = 0;
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        resetSparkles();
      }
    };

    const onFocus = () => {
      resetSparkles();
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <div ref={containerRef} />;
}

export default function App() {
  return (
    <>
      <AnimatedCursor
        innerSize={8}
        outerSize={35}
        color="255, 0, 0"
        outerAlpha={0.15}
        innerScale={0.8}
        outerScale={2.5}
        outerStyle={{
          border: '2px solid rgba(255, 0, 0, 0.9)',
          boxShadow: '0 0 8px rgba(255, 0, 0, 0.8), 0 0 20px rgba(255, 0, 0, 0.4), inset 0 0 8px rgba(255, 0, 0, 0.2)',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          mixBlendMode: 'normal',
        }}
        innerStyle={{
          backgroundColor: 'rgba(255, 0, 0, 1)',
          boxShadow: '0 0 6px rgba(255, 0, 0, 1), 0 0 12px rgba(255, 0, 0, 0.8), 0 0 20px rgba(255, 0, 0, 0.5)',
        }}
        showSystemCursor={false}
        trailingSpeed={6}
        clickables={['a', 'button', 'input', 'textarea', 'select', 'label']}
      />
      <SparkleTrail />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="category/:slug" element={<Category />} />
          <Route path="search" element={<Search />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order/:orderId" element={<OrderConfirmation />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="about" element={<ContentPage overrideSlug="about" />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<ContentPage overrideSlug="faq" />} />
          <Route path="privacy" element={<ContentPage overrideSlug="privacy" />} />
          <Route path="terms" element={<ContentPage overrideSlug="terms" />} />
          <Route path="shipping" element={<ContentPage overrideSlug="shipping" />} />
          <Route path="content/:slug" element={<ContentPage />} />
          <Route path="account" element={<ProtectedRoute><Account /></ProtectedRoute>}>
            <Route index element={<Profile />} />
            <Route path="orders" element={<OrderHistory />} />
            <Route path="addresses" element={<Addresses />} />
          </Route>
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/:id" element={<ProductForm />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="categories/:id" element={<CategoryForm />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="orders/:orderId" element={<OrderDetail />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="invoices" element={<AdminInvoices />} />
          <Route path="invoices/:orderId" element={<InvoiceView />} />
          <Route path="returns" element={<AdminReturns />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="shipping" element={<AdminShipping />} />
          <Route path="content/:slug" element={<ContentForm />} />
        </Route>
      </Routes>
    </>
  );
}