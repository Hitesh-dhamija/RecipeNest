import mongoose from "mongoose";
import Reaction from "../models/reaction.model.js";

export const addReaction = async (req, res) => {
  const { commentId, userId, reactionType } = req.body;

  try {
    // 1️⃣ Check if reaction already exists
    const existingReaction = await Reaction.findOne({
      commentID: commentId,
      userID: userId,
    });

    // 2️⃣ Toggle / replace reaction
    if (existingReaction) {
      if (existingReaction.reactionType === reactionType) {
        // same reaction → remove
        await existingReaction.deleteOne();
      } else {
        // different reaction → update
        existingReaction.reactionType = reactionType;
        await existingReaction.save();
      }
    } else {
      // new reaction
      await Reaction.create({
        commentID: commentId,
        userID: userId,
        reactionType,
      });
    }

    // 3️⃣ Recalculate reaction counts
    const reactions = await Reaction.aggregate([
      {
        $match: {
          commentID: new mongoose.Types.ObjectId(commentId),
        },
      },
      {
        $group: {
          _id: "$reactionType",
          count: { $sum: 1 },
        },
      },
    ]);

    // 4️⃣ Normalize response shape
    const reactionCounts = {
      like: 0,
      love: 0,
      laugh: 0,
      wow: 0,
    };

    reactions.forEach((r) => {
      reactionCounts[r._id] = r.count;
    });

    // 5️⃣ Return what frontend needs
    res.status(200).json({ reactions: reactionCounts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Controller to get reactions for a comment
export const getReactions = async (req, res) => {
  const { commentId } = req.params;
  try {
    const reactions = await Reaction.find({ commentID: commentId }).populate(
      "userID",
      "name"
    );
    res.status(200).json(reactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
