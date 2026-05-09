import express from 'express';
import { body } from 'express-validator';
import { register, login, registerAdmin, getMe, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.post('/register', [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
], register);
router.post('/login', [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
], login);
router.post('/register-admin', [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('inviteCode').notEmpty().withMessage('Invite code is required'),
], registerAdmin);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
export default router;
//# sourceMappingURL=authRoutes.js.map