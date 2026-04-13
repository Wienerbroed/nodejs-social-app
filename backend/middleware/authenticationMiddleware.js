// backend/middleware/authenticationMiddleware.js

import jwt from "jsonwebtoken";

export const protectRoute = (request, response, next) => {
    const authorizationHeader = request.headers.authorization;

    if (!authorizationHeader) {
        return response.status(401).json({ message: "Not authorized" });
    }

    const token = authorizationHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        request.userId = decoded.userId;
        next();
    } catch (error) {
        return response.status(401).json({ message: "Invalid token" });
    }
};