"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAdmin = exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({
                status: 'fail',
                message: 'No authorization header'
            });
        }
        const token = authHeader.split(' ');
        if (!token) {
            return res.status(401).json({
                status: 'fail',
                message: 'Invalid authorization header'
            });
        }
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        return res.status(401).json({
            status: 'fail',
            message: 'Invalid or expired token'
        });
    }
};
exports.authenticate = authenticate;
const isAdmin = (req, res, next) => {
    if (!req.user?.is_admin) {
        return res.status(403).json({
            status: 'fail',
            message: 'Admin access required'
        });
    }
    next();
};
exports.isAdmin = isAdmin;
//# sourceMappingURL=authMiddleware.js.map