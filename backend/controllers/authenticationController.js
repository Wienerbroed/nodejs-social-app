import User from "../models/User.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { generateToken } from "../utils/generateToken.js";

export const registerUser = async (request, response) => {
    const { username, emailAddress, password } = request.body;

    const existingUser = await User.findOne({ emailAddress });
    if (existingUser) {
        return response.status(400).json({ message: "User already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        emailAddress,
        passwordHash
    });

    response.json({
        token: generateToken(user._id)
    });
};

export const loginUser = async (request, response) => {
    const { emailAddress, password } = request.body;

    const user = await User.findOne({ emailAddress });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return response.status(401).json({ message: "Invalid credentials" });
    }

    response.json({
        token: generateToken(user._id)
    });
};

export const forgotPassword = async (request, response) => {
    const user = await User.findOne({ emailAddress: request.body.emailAddress });

    if (!user) {
        return response.status(404).json({ message: "User not found" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

    await user.save();

    response.json({
        message: "Reset token generated",
        resetToken
    });
};

export const resetPassword = async (request, response) => {
    const user = await User.findOne({
        resetPasswordToken: request.params.token,
        resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) {
        return response.status(400).json({ message: "Invalid or expired token" });
    }

    user.passwordHash = await bcrypt.hash(request.body.password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    response.json({ message: "Password updated" });
};