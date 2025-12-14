"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const authService_1 = require("../services/authService");
const User_1 = require("../models/User");
exports.authController = {
    async register(req, res) {
        try {
            const user = await authService_1.authService.register(req.body);
            res.status(201).json({
                status: 'success',
                message: 'User registered successfully',
                data: user
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async login(req, res) {
        try {
            const result = await authService_1.authService.login(req.body);
            res.status(200).json({
                status: 'success',
                message: 'Login successful',
                data: result
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async getMe(req, res) {
        try {
            const user = await User_1.UserModel.findById(req.user.id);
            res.status(200).json({
                status: 'success',
                data: user
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    }
};
//# sourceMappingURL=authController.js.map