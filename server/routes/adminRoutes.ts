import express from 'express';
import { getUsers, getStats, getAnalytics, getSalesReport } from '../controllers/adminController.js';
import { getReviews, deleteReview } from '../controllers/adminReviewsController.js';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { getBrands, createBrand, updateBrand, deleteBrand } from '../controllers/adminBrandsController.js';
import { getDiscounts, createDiscount, updateDiscount, deleteDiscount } from '../controllers/adminDiscountsController.js';
import { getCampaigns, createCampaign, updateCampaign, deleteCampaign } from '../controllers/adminCampaignsController.js';
import { getShippingOptions, createShippingOption, updateShippingOption, deleteShippingOption } from '../controllers/adminShippingController.js';
import { getReturns, createReturn, updateReturnStatus, deleteReturn } from '../controllers/adminReturnsController.js';
import { uploadImage } from '../controllers/uploadController.js';
import { upload } from '../middleware/upload.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();
router.use(protect, admin);

router.post('/upload', upload.single('file'), uploadImage);

router.get('/users', getUsers);
router.get('/stats', getStats);
router.get('/analytics', getAnalytics);
router.get('/reports/sales', getSalesReport);
router.get('/reviews', getReviews);
router.delete('/reviews/:id', deleteReview);

router.get('/settings', getSettings);
router.put('/settings', updateSettings);

router.get('/brands', getBrands);
router.post('/brands', createBrand);
router.put('/brands/:id', updateBrand);
router.delete('/brands/:id', deleteBrand);

router.get('/discounts', getDiscounts);
router.post('/discounts', createDiscount);
router.put('/discounts/:id', updateDiscount);
router.delete('/discounts/:id', deleteDiscount);

router.get('/campaigns', getCampaigns);
router.post('/campaigns', createCampaign);
router.put('/campaigns/:id', updateCampaign);
router.delete('/campaigns/:id', deleteCampaign);

router.get('/shipping', getShippingOptions);
router.post('/shipping', createShippingOption);
router.put('/shipping/:id', updateShippingOption);
router.delete('/shipping/:id', deleteShippingOption);

router.get('/returns', getReturns);
router.post('/returns', createReturn);
router.patch('/returns/:id/status', updateReturnStatus);
router.delete('/returns/:id', deleteReturn);

export default router;
