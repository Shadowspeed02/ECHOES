import Reply from '../models/reply.model.js';
import Comment from '../models/comment.model.js';

export const createReply = async (req, res) => {
    try {
        const commentId = req.params.id;
        const userId = req.id;
        const { content } = req.body;

        if (!content) {
            return res.status(400).json({ message: 'Reply content is required', success: false });
        }

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ message: 'Comment not found', success: false });
        }

        const reply = await Reply.create({
            content,
            userId,
            commentId
        });

        await reply.populate({
            path: 'userId',
            select: 'firstName lastName photoUrl'
        });

        comment.replies.push(reply._id);
        await comment.save();

        return res.status(201).json({
            success: true,
            message: 'Reply added successfully',
            reply
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Error adding reply',
            error: error.message
        });
    }
};

export const getReplies = async (req, res) => {
    try {
        const commentId = req.params.id;
        const replies = await Reply.find({ commentId })
            .populate({
                path: 'userId',
                select: 'firstName lastName photoUrl'
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            replies
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Error fetching replies',
            error: error.message
        });
    }
};

export const deleteReply = async (req, res) => {
    try {
        const replyId = req.params.id;
        const userId = req.id;

        const reply = await Reply.findById(replyId);
        if (!reply) {
            return res.status(404).json({ success: false, message: 'Reply not found' });
        }

        if (reply.userId.toString() !== userId) {
            return res.status(403).json({ success: false, message: 'Not authorized to delete this reply' });
        }

        const comment = await Comment.findById(reply.commentId);
        if (comment) {
            comment.replies = comment.replies.filter(id => id.toString() !== replyId);
            await comment.save();
        }

        await Reply.findByIdAndDelete(replyId);

        return res.status(200).json({
            success: true,
            message: 'Reply deleted successfully'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Error deleting reply',
            error: error.message
        });
    }
};

export const likeReply = async (req, res) => {
    try {
        const userId = req.id;
        const replyId = req.params.id;

        const reply = await Reply.findById(replyId).populate('userId');
        if (!reply) {
            return res.status(404).json({ success: false, message: 'Reply not found' });
        }

        const alreadyLiked = reply.likes.includes(userId);

        if (alreadyLiked) {
            reply.likes = reply.likes.filter(id => id.toString() !== userId);
            reply.numberOfLikes -= 1;
        } else {
            reply.likes.push(userId);
            reply.numberOfLikes += 1;
        }

        await reply.save();

        return res.status(200).json({
            success: true,
            message: alreadyLiked ? 'Reply unliked' : 'Reply liked',
            updatedReply: reply
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Error liking reply',
            error: error.message
        });
    }
};
