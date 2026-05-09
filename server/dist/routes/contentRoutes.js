import express from 'express';
import { getBySlug, getAll, createContent, updateContent, deleteContent, } from '../controllers/contentController.js';
import { protect, admin } from '../middleware/auth.js';
const router = express.Router();
router.get('/', getAll);
router.get('/:slug', getBySlug);
router.post('/', protect, admin, createContent);
router.put('/:slug', protect, admin, updateContent);
router.delete('/:slug', protect, admin, deleteContent);
export default router;
//# sourceMappingURL=contentRoutes.js.map