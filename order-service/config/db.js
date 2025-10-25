import mongoose from 'mongoose';
export async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/ordersdb';
  await mongoose.connect(uri, {});
  console.log('✅ Order Service connected to MongoDB');
}
