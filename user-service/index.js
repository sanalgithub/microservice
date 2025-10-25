import express from 'express';
import userRoutes from './routes/userRoutes.js';
import { connectDB } from './config/db.js';
const app = express();
app.use(express.json());
app.use('/users', userRoutes);
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 User Service running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to start User Service', err);
});
