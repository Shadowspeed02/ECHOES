import mongoose from "mongoose";

const replySchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    commentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment',
        required: true
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    numberOfLikes: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const Reply = mongoose.model('Reply', replySchema);

export default Reply;
