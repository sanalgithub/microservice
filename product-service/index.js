import express from 'express';
import productRoutes from './routes/productRoutes.js';
import { connectDB } from './config/db.js';
const app = express();
app.use(express.json());
app.use('/products', productRoutes);
const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Product Service running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to start Product Service', err);
});
