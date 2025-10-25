import Product from '../models/Product.js';
import redis from '../config/redis.js';

export async function listProducts(req, res) {
  try {
    const cached = await redis.get('products');
    if (cached) {
      console.log('✅ Cache hit for products');
      return res.json(JSON.parse(cached));
    }
    console.log('⚙️ Cache miss for products - querying MongoDB');
    const products = await Product.find();
    await redis.set('products', JSON.stringify(products), 'EX', 60); // cache for 60s
    res.json(products);
  } catch (err) {
    console.error('Error fetching products', err);
    res.status(500).json({ message: err.message });
  }
}

export async function getProduct(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function createProduct(req, res) {
  try {
    const { name, stock } = req.body;
    if (!name) return res.status(400).json({ message: 'Name required' });
    const p = await Product.create({ name, stock: stock || 0 });
    // invalidate cache
    try {
      await redis.del('products');
      console.log('🗑️ Invalidated products cache');
    } catch (e) {
      console.error('Failed to invalidate cache', e);
    }
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
