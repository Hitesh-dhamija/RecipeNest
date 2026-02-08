import { Router } from 'express';
import { addComment, getComments } from "../controllers/comment.controller.js";

const router = Router();

router.route("/").post(addComment);
router.route("/:recipeID").get(getComments);

export default router;
