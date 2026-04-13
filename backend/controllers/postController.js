import Post from "../models/Post.js";

export const createPost = async (request, response) => {
    try {
        const { content, image, video } = request.body;

        if (!content) {
            return response.status(400).json({
                message: "Post content is required"
            });
        }

        const newPost = {
            user: request.user.id,
            content,
            image,
            video,
            likes: [],
            comments: [],
            createdAt: new Date()
        };

        // save to DB (example)
        const createdPost = await Post.create(newPost);

        response.status(201).json(createdPost);

    } catch (error) {
        console.error(error);
        response.status(500).json({ message: "Server error" });
    }
};

export const getPosts = async (request, response) => {
    const page = Number(request.query.page) || 1;
    const limit = 10;

    const posts = await Post.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

    response.json(posts);
};

export const toggleLikePost = async (request, response) => {
    const post = await Post.findById(request.params.postId);

    const alreadyLiked = post.likes.includes(request.userId);

    if (alreadyLiked) {
        post.likes = post.likes.filter(
            (id) => id.toString() !== request.userId
        );
    } else {
        post.likes.push(request.userId);
    }

    await post.save();
    response.json(post);
};

export const deletePost = async (request, response) => {
    const post = await Post.findById(request.params.postId);

    if (post.author.toString() !== request.userId) {
        return response.status(403).json({ message: "Not allowed" });
    }

    await post.deleteOne();
    response.json({ message: "Post deleted" });
};

