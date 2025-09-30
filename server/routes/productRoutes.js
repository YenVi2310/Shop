import express from 'express';
import { addProducts, getProducts } from '../controllers/productController.js';
import { addToCart, getCart } from '../controllers/cartController.js';

const router = express.Router();

router.post('/add', addProducts);
router.get('/products', getProducts);
router.post('/cart', addToCart);
router.get('/cart', getCart);

export default router;