import express from 'express';
import { createOrder, getOrderById, getMyOrders, getAllOrders, updateOrderStatus, } from '../controllers/orderController.js';
import { protect, admin, optionalAuth } from '../middleware/auth.js';
const router = express.Router();
router.post('/', optionalAuth, createOrder);
router.get('/my', protect, getMyOrders);
router.get('/', protect, admin, getAllOrders);
router.get('/:orderId', optionalAuth, getOrderById);
router.patch('/:orderId/status', protect, admin, updateOrderStatus);
export default router;
//# sourceMappingURL=orderRoutes.js.map