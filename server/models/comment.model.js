
import mongoose ,{Schema} from 'mongoose';




const commentSchema = new Schema({
  recipeID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe',
    required: true
  },
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});


export const Comment = mongoose.model("Comment", commentSchema);

