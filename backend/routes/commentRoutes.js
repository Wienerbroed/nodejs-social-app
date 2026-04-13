// routes/commentRoutes.js
import express from "express";
import { createComment, deleteComment } from "../controllers/commentController.js";
import { protectRoute } from "../middleware/authenticationMiddleware.js";

const router = express.Router();

router.post("/:postId", protectRoute, createComment);
router.delete("/:commentId", protectRoute, deleteComment);

export default router;