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

export default function App() {
  return (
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
  );
}
