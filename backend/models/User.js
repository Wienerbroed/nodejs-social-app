import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    emailAddress: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },

    profilePicture: { type: String },
    birthDate: { type: Date },
    relationshipStatus: { type: String },
    workplace: { type: String },
    position: { type: String },
    interests: [{ type: String }],
    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date },
}, { timestamps: true });

export default mongoose.model("User", userSchema);