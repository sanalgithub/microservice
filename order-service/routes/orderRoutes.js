import express from 'express';
import { createOrder, listOrders } from '../controllers/orderController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
const router = express.Router();
router.post('/', authenticate, createOrder);
router.get('/', authenticate, listOrders);
export default router;
