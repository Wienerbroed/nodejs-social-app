import User from "../models/User.js";

export const getMyProfile = async (request, response) => {
    const user = await User.findById(request.userId);
    response.json(user);
};

export const updateProfile = async (request, response) => {
    const user = await User.findById(request.userId);

    user.profilePicture = request.body.profilePicture;
    user.birthDate = request.body.birthDate;
    user.relationshipStatus = request.body.relationshipStatus;
    user.workplace = request.body.workplace;
    user.position = request.body.position;
    user.interests = request.body.interests;

    await user.save();

    response.json(user);
};