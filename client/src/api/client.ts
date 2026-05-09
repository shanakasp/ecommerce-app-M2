import type {
  Product,
  Category,
  Order,
  PaginatedProducts,
  PaginatedOrders,
  Review,
  ContentPage,
  User,
  Address,
} from '../types';

const API_BASE = '/api';

export function getToken(): string | null {
  return localStorage.getItem('ecommerce-token');
}

function getAuthHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders(), ...(options.headers as Record<string, string>) },
    ...options,
  });
  const data = (await res.json().catch(() => ({}))) as { message?: string };
  if (!res.ok) throw new Error(data.message || res.statusText || 'Request failed');
  return data as T;
}

export const api = {
  get: <T>(endpoint: string) => request<T>(endpoint, { method: 'GET' }),
  post: <T>(endpoint: string, body?: unknown) =>
    request<T>(endpoint, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(endpoint: string, body?: unknown) =>
    request<T>(endpoint, { method: 'PUT', body: JSON.stringify(body ?? {}) }),
  patch: <T>(endpoint: string, body?: unknown) =>
    request<T>(endpoint, { method: 'PATCH', body: JSON.stringify(body ?? {}) }),
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: 'DELETE' }),
};

// Auth
export async function register(body: { name: string; email: string; password: string }): Promise<{ token: string }> {
  return api.post('/auth/register', body);
}
export async function login(body: { email: string; password: string }): Promise<{ token: string }> {
  return api.post('/auth/login', body);
}
export async function adminRegister(body: {
  name: string;
  email: string;
  password: string;
  inviteCode: string;
}): Promise<{ token: string }> {
  return api.post('/auth/register-admin', body);
}
export async function getMe(): Promise<User> {
  return api.get('/auth/me');
}
export async function updateProfile(body: { name?: string; email?: string }): Promise<unknown> {
  return api.put('/auth/profile', body);
}

// Products
export async function getProducts(params: Record<string, string | number> = {}): Promise<PaginatedProducts> {
  const q = new URLSearchParams(params as Record<string, string>).toString();
  return api.get(`/products${q ? `?${q}` : ''}`);
}
export async function getProductBySlug(slug: string): Promise<Product> {
  return api.get(`/products/${slug}`);
}
export async function getProductById(id: string): Promise<Product> {
  return api.get(`/products/id/${id}`);
}
export async function getRelatedProducts(slug: string): Promise<Product[]> {
  return api.get(`/products/related/${slug}`);
}
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return api.get(`/products/featured?limit=${limit}`);
}

// Categories
export async function getCategories(): Promise<Category[]> {
  return api.get('/categories');
}
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const list = await api.get<Category[]>('/categories');
  return list.find((c) => c.slug === slug) ?? null;
}

// Orders
export async function createOrder(order: {
  items: Array<{ product: string; name: string; price: number; quantity: number; image?: string }>;
  subtotal: number;
  shipping: number;
  tax: number;
  shippingAddress: Record<string, string>;
}): Promise<{ orderId: string }> {
  return api.post('/orders', order);
}
export async function getOrder(orderId: string): Promise<Order> {
  return api.get(`/orders/${orderId}`);
}
export async function getMyOrders(page = 1): Promise<PaginatedOrders> {
  return api.get(`/orders/my?page=${page}&limit=10`);
}

// Reviews
export async function getReviews(productId: string): Promise<Review[]> {
  return api.get(`/reviews/product/${productId}`);
}
export async function createReview(
  productId: string,
  { rating, comment }: { rating: number; comment: string }
): Promise<Review> {
  return api.post(`/reviews/product/${productId}`, { rating, comment });
}

// Content
export async function getContentBySlug(slug: string): Promise<ContentPage> {
  return api.get(`/content/${slug}`);
}
export async function getAllContent(): Promise<ContentPage[]> {
  return api.get('/content');
}

// User: wishlist, addresses
export async function getWishlist(): Promise<Product[]> {
  return api.get('/users/wishlist');
}
export async function toggleWishlist(productId: string): Promise<unknown> {
  return api.post(`/users/wishlist/${productId}`);
}
export async function removeFromWishlist(productId: string): Promise<unknown> {
  return api.delete(`/users/wishlist/${productId}`);
}
export async function addAddress(body: Partial<Address>): Promise<unknown> {
  return api.post('/users/addresses', body);
}
export async function updateAddress(addressId: string, body: Partial<Address>): Promise<unknown> {
  return api.put(`/users/addresses/${addressId}`, body);
}
export async function deleteAddress(addressId: string): Promise<unknown> {
  return api.delete(`/users/addresses/${addressId}`);
}

// Admin (requires admin role)
export async function adminUploadImage(file: File): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append('file', file);
  const url = `${API_BASE}/admin/upload`;
  const res = await fetch(url, {
    method: 'POST',
    body: formData,
    headers: getAuthHeaders(),
  });
  const data = (await res.json().catch(() => ({}))) as { message?: string; url?: string };
  if (!res.ok) throw new Error(data.message || res.statusText || 'Upload failed');
  if (!data.url) throw new Error('No URL returned from upload');
  return { url: data.url };
}

export async function adminGetStats(): Promise<{
  usersCount: number;
  productsCount: number;
  ordersCount: number;
  recentOrders: Order[];
  totalRevenue: number;
  ordersToday: number;
  ordersThisWeek: number;
  lowStockCount: number;
  lowStockProducts: Array<{ _id: string; name: string; slug: string }>;
  ordersByStatus?: Record<string, number>;
}> {
  return api.get('/admin/stats');
}
export async function adminGetOrder(orderId: string): Promise<Order> {
  return api.get(`/orders/${orderId}`);
}
export async function adminGetUsers(params: { page?: number; limit?: number; search?: string; role?: string } = {}): Promise<{
  users: Array<{ _id: string; name: string; email: string; role: string; createdAt: string }>;
  total: number;
  page: number;
  pages: number;
}> {
  const q = new URLSearchParams(params as Record<string, string>).toString();
  return api.get(`/admin/users${q ? `?${q}` : ''}`);
}
export async function adminGetOrders(params: { page?: number; limit?: number; status?: string; orderId?: string; from?: string; to?: string } = {}): Promise<{
  orders: Order[];
  total: number;
  page: number;
  pages: number;
}> {
  const q = new URLSearchParams(params as Record<string, string>).toString();
  return api.get(`/orders${q ? `?${q}` : ''}`);
}
export async function adminGetAnalytics(): Promise<{ byMonth: Array<{ _id: { year: number; month: number }; revenue: number; count: number }>; totalRevenue: number }> {
  return api.get('/admin/analytics');
}
export async function adminGetSalesReport(params: { from?: string; to?: string } = {}): Promise<{
  from: string;
  to: string;
  totalRevenue: number;
  orderCount: number;
  orders: Order[];
}> {
  const q = new URLSearchParams(params as Record<string, string>).toString();
  return api.get(`/admin/reports/sales${q ? `?${q}` : ''}`);
}
export interface AdminSettings {
  _id: string;
  storeName: string;
  supportEmail: string;
  currency: string;
  notifyOnOrder: boolean;
  notifyOnNewUser: boolean;
}
export async function adminGetSettings(): Promise<AdminSettings> {
  return api.get('/admin/settings');
}
export async function adminUpdateSettings(body: Partial<AdminSettings>): Promise<AdminSettings> {
  return api.put('/admin/settings', body);
}
export interface Brand {
  id: string;
  _id?: string;
  name: string;
  slug: string;
  description?: string;
}
export async function adminGetBrands(): Promise<Brand[]> {
  return api.get('/admin/brands');
}
export async function adminCreateBrand(body: { name: string; description?: string }): Promise<Brand> {
  return api.post('/admin/brands', body);
}
export async function adminUpdateBrand(id: string, body: { name?: string; description?: string }): Promise<Brand> {
  return api.put(`/admin/brands/${id}`, body);
}
export async function adminDeleteBrand(id: string): Promise<{ message: string }> {
  return api.delete(`/admin/brands/${id}`);
}
export interface Discount {
  _id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder?: number;
  expiresAt?: string;
  usedCount: number;
  usageLimit?: number;
  active: boolean;
}
export async function adminGetDiscounts(): Promise<Discount[]> {
  return api.get('/admin/discounts');
}
export async function adminCreateDiscount(body: { code: string; type: 'percentage' | 'fixed'; value: number; minOrder?: number; expiresAt?: string; usageLimit?: number }): Promise<Discount> {
  return api.post('/admin/discounts', body);
}
export async function adminUpdateDiscount(id: string, body: { active?: boolean; expiresAt?: string; usageLimit?: number }): Promise<Discount> {
  return api.put(`/admin/discounts/${id}`, body);
}
export async function adminDeleteDiscount(id: string): Promise<{ message: string }> {
  return api.delete(`/admin/discounts/${id}`);
}
export interface Campaign {
  _id: string;
  name: string;
  type: 'banner' | 'email';
  content: string;
  startDate?: string;
  endDate?: string;
  active: boolean;
}
export async function adminGetCampaigns(): Promise<Campaign[]> {
  return api.get('/admin/campaigns');
}
export async function adminCreateCampaign(body: { name: string; type?: 'banner' | 'email'; content?: string; startDate?: string; endDate?: string; active?: boolean }): Promise<Campaign> {
  return api.post('/admin/campaigns', body);
}
export async function adminUpdateCampaign(id: string, body: Partial<Campaign>): Promise<Campaign> {
  return api.put(`/admin/campaigns/${id}`, body);
}
export async function adminDeleteCampaign(id: string): Promise<{ message: string }> {
  return api.delete(`/admin/campaigns/${id}`);
}
export interface ShippingOption {
  _id: string;
  name: string;
  price: number;
  minOrder?: number;
  description?: string;
  estimatedDays?: string;
  active: boolean;
}
export async function adminGetShippingOptions(): Promise<ShippingOption[]> {
  return api.get('/admin/shipping');
}
export async function adminCreateShippingOption(body: { name: string; price?: number; minOrder?: number; description?: string; estimatedDays?: string }): Promise<ShippingOption> {
  return api.post('/admin/shipping', body);
}
export async function adminUpdateShippingOption(id: string, body: Partial<ShippingOption>): Promise<ShippingOption> {
  return api.put(`/admin/shipping/${id}`, body);
}
export async function adminDeleteShippingOption(id: string): Promise<{ message: string }> {
  return api.delete(`/admin/shipping/${id}`);
}
export interface ReturnItem { productName: string; quantity: number; reason: string; }
export interface AdminReturn {
  _id: string;
  orderId: string;
  items: ReturnItem[];
  status: string;
  notes?: string;
  createdAt: string;
}
export async function adminGetReturns(params: { page?: number; limit?: number; status?: string } = {}): Promise<{ returns: AdminReturn[]; total: number; page: number; pages: number }> {
  const q = new URLSearchParams(params as Record<string, string>).toString();
  return api.get(`/admin/returns${q ? `?${q}` : ''}`);
}
export async function adminCreateReturn(body: { orderId: string; items: ReturnItem[]; notes?: string }): Promise<AdminReturn> {
  return api.post('/admin/returns', body);
}
export async function adminUpdateReturnStatus(id: string, status: string): Promise<AdminReturn> {
  return api.patch(`/admin/returns/${id}/status`, { status });
}
export async function adminDeleteReturn(id: string): Promise<{ message: string }> {
  return api.delete(`/admin/returns/${id}`);
}
export async function adminGetReviews(params: { page?: number; limit?: number; productId?: string } = {}): Promise<{
  reviews: Array<{ _id: string; product: { name: string; slug: string }; user?: { name: string; email: string }; name: string; rating: number; comment: string; createdAt: string }>;
  total: number;
  page: number;
  pages: number;
}> {
  const q = new URLSearchParams(params as Record<string, string>).toString();
  return api.get(`/admin/reviews${q ? `?${q}` : ''}`);
}
export async function adminDeleteReview(id: string): Promise<{ message: string }> {
  return api.delete(`/admin/reviews/${id}`);
}
export async function adminUpdateOrderStatus(orderId: string, status: string): Promise<Order> {
  return api.patch(`/orders/${orderId}/status`, { status }) as Promise<Order>;
}
export async function adminCreateProduct(body: Partial<Product> & { name: string; price: number; description: string }): Promise<Product> {
  return api.post('/products', body);
}
export async function adminUpdateProduct(id: string, body: Partial<Product>): Promise<Product> {
  return api.put(`/products/${id}`, body);
}
export async function adminDeleteProduct(id: string): Promise<{ message: string }> {
  return api.delete(`/products/${id}`);
}
export async function adminCreateCategory(body: { name: string; slug?: string; image?: string }): Promise<Category> {
  return api.post('/categories', body);
}
export async function adminUpdateCategory(id: string, body: { name?: string; slug?: string; image?: string }): Promise<Category> {
  return api.put(`/categories/${id}`, body);
}
export async function adminDeleteCategory(id: string): Promise<{ message: string }> {
  return api.delete(`/categories/${id}`);
}
export async function adminCreateContent(body: { slug: string; title: string; body: string; metaDescription?: string }): Promise<ContentPage & { slug: string }> {
  return api.post('/content', body);
}
export async function adminUpdateContent(slug: string, body: { title?: string; body?: string; metaDescription?: string }): Promise<ContentPage & { slug: string }> {
  return api.put(`/content/${slug}`, body);
}
export async function adminDeleteContent(slug: string): Promise<{ message: string }> {
  return api.delete(`/content/${slug}`);
}
