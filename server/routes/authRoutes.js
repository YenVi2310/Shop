import express from 'express';
import { register, login, getMe, forgotPassword, resetPassword } from '../controllers/authController.js';
import { getProducts, addProducts } from '../controllers/productController.js';
import authenticateToken from '../middleware/auth.js'; 

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticateToken, getMe);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/products', getProducts);
router.post('/add-products', addProducts);

export default router;