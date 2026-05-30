"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signup = void 0;
const user_model_1 = require("../../connection/models/user.model");
const signup = async (req, res) => {
    try {
        const { username, email, password, age } = req.body;
        const user = new user_model_1.User({
            username,
            email,
            password,
            age
        });
        const savedUser = await user.save();
        res.status(201).json({
            message: "User created successfully",
            data: savedUser
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Error creating user",
            error
        });
    }
};
exports.signup = signup;
//# sourceMappingURL=user.controller.js.map