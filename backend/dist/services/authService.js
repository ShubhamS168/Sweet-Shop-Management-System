"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
exports.authService = {
    async register(input) {
        // Validate input
        if (input.password !== input.confirmPassword) {
            const error = new Error('Passwords do not match');
            error.status = 400;
            throw error;
        }
        if (input.password.length < 8) {
            const error = new Error('Password must be at least 8 characters');
            error.status = 400;
            throw error;
        }
        // Check if user exists
        const existingEmail = await User_1.UserModel.findByEmail(input.email);
        if (existingEmail) {
            const error = new Error('Email already registered');
            error.status = 400;
            throw error;
        }
        const existingUsername = await User_1.UserModel.findByUsername(input.username);
        if (existingUsername) {
            const error = new Error('Username already taken');
            error.status = 400;
            throw error;
        }
        // Hash password
        const passwordHash = await bcrypt_1.default.hash(input.password, 10);
        // Create user
        const user = await User_1.UserModel.create(input.email, input.username, passwordHash);
        return {
            id: user.id,
            email: user.email,
            username: user.username,
            is_admin: user.is_admin
        };
    },
    async login(input) {
        const user = await User_1.UserModel.findByEmail(input.email);
        if (!user) {
            const error = new Error('Invalid credentials');
            error.status = 401;
            throw error;
        }
        const passwordMatch = await bcrypt_1.default.compare(input.password, user.password_hash);
        if (!passwordMatch) {
            const error = new Error('Invalid credentials');
            error.status = 401;
            throw error;
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, is_admin: user.is_admin }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRY || '24h' });
        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                is_admin: user.is_admin
            }
        };
    }
};
//# sourceMappingURL=authService.js.map