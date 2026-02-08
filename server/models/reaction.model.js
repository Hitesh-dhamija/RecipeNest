import mongoose from 'mongoose';

const reactionSchema = new mongoose.Schema({
  commentID: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment', required: true },
  userID: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reactionType: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Reaction', reactionSchema);
