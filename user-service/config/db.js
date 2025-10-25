import mongoose from 'mongoose';
export async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/usersdb';
  await mongoose.connect(uri, {});
  console.log('✅ User Service connected to MongoDB');
}
