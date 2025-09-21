import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  username: { type: String, required: true },
  userId: { type: String, required: true }, // Store the user ID who created the post
  imageUrl: { type: String, required: true },
  caption: { type: String, required: true },
  timestamp: { type: Date, default: Date.now, index: true }, // index for sorting
  likes: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  likedBy: [{ type: String }], // Store user IDs as strings
});

export default mongoose.models.Post || mongoose.model('Post', PostSchema);