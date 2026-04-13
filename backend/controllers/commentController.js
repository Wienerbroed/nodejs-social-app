// controllers/commentController.js
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

export const createComment = async (request, response) => {
    const comment = await Comment.create({
        postId: request.params.postId,
        author: request.userId,
        textContent: request.body.textContent
    });

    response.json(comment);
};

export const deleteComment = async (request, response) => {
    const comment = await Comment.findById(request.params.commentId);
    const post = await Post.findById(comment.postId);

    const isOwnerOfComment = comment.author.toString() === request.userId;
    const isOwnerOfPost = post.author.toString() === request.userId;

    if (!isOwnerOfComment && !isOwnerOfPost) {
        return response.status(403).json({ message: "Not allowed" });
    }

    await comment.deleteOne();
    response.json({ message: "Comment deleted" });
};