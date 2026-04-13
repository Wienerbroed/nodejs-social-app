export const errorHandler = (error, request, response, next) => {
    response.status(500).json({
        message: error.message || "Server error"
    });
};