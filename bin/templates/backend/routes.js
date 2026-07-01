// Backend route templates

export const authRoutesTemplate = () => `import express from 'express';
import {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Public routes (with strict rate limiting)
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/forgot-password', authLimiter, forgotPassword);
router.put('/reset-password/:token', resetPassword);

// Protected routes
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);

export default router;
`;

export const userRoutesTemplate = () => `import express from 'express';
import {
  getProfile,
  updateProfile,
  updatePassword,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.route('/profile').get(getProfile).put(updateProfile);
router.put('/password', updatePassword);

export default router;
`;

export const adminRoutesTemplate = () => `import express from 'express';
import {
  getAllUsers,
  createUser,
  getUserById,
  updateUserRole,
  deleteUser,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes require authentication + admin role
router.use(protect, admin);

router.route('/users').get(getAllUsers).post(createUser);
router.route('/users/:id').get(getUserById).delete(deleteUser);
router.put('/users/:id/role', updateUserRole);

export default router;
`;
