import mongoose from "mongoose";
import { Comment } from "../models/comment.model.js";

export const addComment = async (req, res) => {
  const { recipeID, userID, text } = req.body;
  try {
    const newComment = new Comment({ recipeID, userID, text });
    await newComment.save();
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ error: "Failed to add comment" });
  }
};

export const getComments = async (req, res) => {
  const { recipeID } = req.params;

  try {
    const comments = await Comment.aggregate([
      // 1️⃣ Match recipe
      {
        $match: {
          recipeID: new mongoose.Types.ObjectId(recipeID),
        },
      },

      // 2️⃣ Populate user
      {
        $lookup: {
          from: "users",
          localField: "userID",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },

      // 3️⃣ Lookup reactions
      {
        $lookup: {
          from: "reactions",
          localField: "_id",
          foreignField: "commentID",
          as: "reactionDocs",
        },
      },

      // 4️⃣ Convert reactions array → counts object
      {
        $addFields: {
          reactions: {
            like: {
              $size: {
                $filter: {
                  input: "$reactionDocs",
                  as: "r",
                  cond: { $eq: ["$$r.reactionType", "like"] },
                },
              },
            },
            love: {
              $size: {
                $filter: {
                  input: "$reactionDocs",
                  as: "r",
                  cond: { $eq: ["$$r.reactionType", "love"] },
                },
              },
            },
            laugh: {
              $size: {
                $filter: {
                  input: "$reactionDocs",
                  as: "r",
                  cond: { $eq: ["$$r.reactionType", "laugh"] },
                },
              },
            },
            wow: {
              $size: {
                $filter: {
                  input: "$reactionDocs",
                  as: "r",
                  cond: { $eq: ["$$r.reactionType", "wow"] },
                },
              },
            },
          },
        },
      },

      // 5️⃣ Cleanup response
      {
        $project: {
          text: 1,
          createdAt: 1,
          userID: "$user._id",
          user: { name: "$user.name" },
          reactions: 1,
        },
      },

      // 6️⃣ Newest first
      { $sort: { createdAt: -1 } },
    ]);

    res.status(200).json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch comments" });
  }
};
