import express from 'express';
import { listProducts, getProduct, createProduct } from '../controllers/productController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
const router = express.Router();
router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', authenticate, createProduct);
export default router;
