import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";

import { connectDatabase } from "./config/database.js";

import authenticationRoutes from "./routes/authenticationRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

dotenv.config();

const app = express();

// ---------------- SECURITY ----------------
app.use(helmet());

const limiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 100
});
app.use(limiter);

// ---------------- CORE ----------------
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ---------------- DB ----------------
connectDatabase();

// ---------------- ROUTES ----------------
app.get("/", (request, response) => {
    response.send("API is running");
});
app.use("/api/auth", authenticationRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);

// ---------------- START ----------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});