import express from 'express';
import { addAddress, updateAddress, deleteAddress, getWishlist, toggleWishlist } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.use(protect);
router.get('/wishlist', getWishlist);
router.post('/wishlist/:productId', toggleWishlist);
router.delete('/wishlist/:productId', toggleWishlist);
router.post('/addresses', addAddress);
router.put('/addresses/:addressId', updateAddress);
router.delete('/addresses/:addressId', deleteAddress);
export default router;
//# sourceMappingURL=userRoutes.js.map