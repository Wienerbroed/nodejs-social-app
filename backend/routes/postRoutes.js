import express from "express";
import { createPost, getPosts, toggleLikePost, deletePost } from "../controllers/postController.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { protectRoute } from "../middleware/authenticationMiddleware.js";

const router = express.Router();

router.get("/", protectRoute, getPosts);
router.post("/", protectRoute, createPost);
router.put("/:postId/like", protectRoute, toggleLikePost);
router.delete("/:postId", protectRoute, deletePost);
router.post("/", protectRoute, upload.array("mediaFiles", 5), (request, response, next) => {
    request.body.mediaUrls = request.files.map(file => `/uploads/${file.filename}`);
    next();
}, createPost);

export default router;