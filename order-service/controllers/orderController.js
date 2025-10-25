import Order from '../models/Order.js';
import axios from 'axios';

export async function createOrder(req, res) {
  try {
    const { productId } = req.body;
    const userId = req.user.id;
    // validate product exists by calling product service (use internal docker DNS)
    const prodResp = await axios.get(`http://product-service:3000/products/${productId}`);
    const product = prodResp.data;
    if (!product) return res.status(400).json({ message: 'Product not found' });
    if (product.stock <= 0) return res.status(400).json({ message: 'Out of stock' });
    const order = await Order.create({ productId, userId, item: product.name });
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: err.message });
  }
}

export async function listOrders(req, res) {
  const orders = await Order.find();
  res.json(orders);
}
