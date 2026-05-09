import express from 'express';
import { getProducts, getProductById, getProductBySlug, getFeaturedProducts, getRelatedProducts, createProduct, updateProduct, deleteProduct, } from '../controllers/productController.js';
import { protect, admin } from '../middleware/auth.js';
const router = express.Router();
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/related/:slug', getRelatedProducts);
router.get('/id/:id', getProductById);
router.get('/:slug', getProductBySlug);
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);
export default router;
//# sourceMappingURL=productRoutes.js.map