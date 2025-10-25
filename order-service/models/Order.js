import mongoose from 'mongoose';
const OrderSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  userId: { type: String, required: true },
  item: { type: String },
}, { timestamps: true });
export default mongoose.model('Order', OrderSchema);
