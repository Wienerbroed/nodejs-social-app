import express from "express";
import { getMyProfile, updateProfile } from "../controllers/userController.js";
import { protectRoute } from "../middleware/authenticationMiddleware.js";

const router = express.Router();

router.get("/me", protectRoute, getMyProfile);
router.put("/me", protectRoute, updateProfile);

export default router;