import express from 'express';
import { getReviewsByProduct, createReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.get('/product/:productId', getReviewsByProduct);
router.post('/product/:productId', protect, createReview);
export default router;
//# sourceMappingURL=reviewRoutes.js.map