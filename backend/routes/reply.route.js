import express from 'express';
import { isAuthenticated } from '../middleware/isAuthenticated.js';
import { createReply, getReplies, deleteReply, likeReply } from '../controllers/reply.controller.js';

const router = express.Router();

// Create a reply to a comment
router.post('/:id/reply', isAuthenticated, createReply);

// Get all replies for a comment
router.get('/:id/replies', getReplies);

// Delete a reply
router.delete('/reply/:id', isAuthenticated, deleteReply);

// Like/unlike a reply
router.get('/reply/:id/like', isAuthenticated, likeReply);

export default router;
