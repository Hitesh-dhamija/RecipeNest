import express from 'express';
import { addReaction, getReactions } from '../controllers/reaction.controller.js';

const router = express.Router();

router.post('/add', addReaction);
router.get('/:commentId', getReactions);

export default router;
