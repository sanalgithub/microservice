import mongoose from 'mongoose';
export async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/productsdb';
  await mongoose.connect(uri, {});
  console.log('✅ Product Service connected to MongoDB');
}
