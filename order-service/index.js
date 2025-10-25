import express from 'express';
import orderRoutes from './routes/orderRoutes.js';
import { connectDB } from './config/db.js';
const app = express();
app.use(express.json());
app.use('/orders', orderRoutes);
const PORT = process.env.PORT || 4000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Order Service running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to start Order Service', err);
});
