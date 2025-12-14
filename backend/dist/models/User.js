"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const connection_1 = __importDefault(require("../database/connection"));
exports.UserModel = {
    async findByEmail(email) {
        const result = await connection_1.default.query('SELECT * FROM users WHERE email = $1', [email]);
        return result.rows || null;
    },
    async findByUsername(username) {
        const result = await connection_1.default.query('SELECT * FROM users WHERE username = $1', [username]);
        return result.rows || null;
    },
    async create(email, username, passwordHash) {
        const result = await connection_1.default.query('INSERT INTO users (email, username, password_hash) VALUES ($1, $2, $3) RETURNING id, email, username, is_admin, created_at', [email, username, passwordHash]);
        return result.rows;
    },
    async findById(id) {
        const result = await connection_1.default.query('SELECT id, email, username, is_admin, created_at FROM users WHERE id = $1', [id]);
        return result.rows || null;
    }
};
//# sourceMappingURL=User.js.map