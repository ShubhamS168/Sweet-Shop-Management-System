"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const User_1 = require("../models/User");
const bcrypt_1 = __importDefault(require("bcrypt"));
// Mock the database
jest.mock('../database/connection');
jest.mock('../models/User');
describe('Authentication Endpoints - TDD Pattern', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    describe('POST /api/auth/register', () => {
        it('should fail if passwords do not match', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/register')
                .send({
                email: 'test@example.com',
                username: 'testuser',
                password: 'Password123',
                confirmPassword: 'DifferentPassword'
            });
            expect(response.status).toBe(400);
            expect(response.body.status).toBe('fail');
            expect(response.body.message).toContain('do not match');
        });
        it('should fail if password is too short', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/register')
                .send({
                email: 'test@example.com',
                username: 'testuser',
                password: 'Pass123',
                confirmPassword: 'Pass123'
            });
            expect(response.status).toBe(400);
            expect(response.body.message).toContain('at least 8 characters');
        });
        it('should fail if email already exists', async () => {
            User_1.UserModel.findByEmail.mockResolvedValueOnce({
                id: 1,
                email: 'test@example.com'
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/register')
                .send({
                email: 'test@example.com',
                username: 'testuser',
                password: 'Password123',
                confirmPassword: 'Password123'
            });
            expect(response.status).toBe(400);
            expect(response.body.message).toContain('already registered');
        });
        it('should successfully register a new user', async () => {
            User_1.UserModel.findByEmail.mockResolvedValueOnce(null);
            User_1.UserModel.findByUsername.mockResolvedValueOnce(null);
            User_1.UserModel.create.mockResolvedValueOnce({
                id: 1,
                email: 'test@example.com',
                username: 'testuser',
                is_admin: false
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/register')
                .send({
                email: 'test@example.com',
                username: 'testuser',
                password: 'Password123',
                confirmPassword: 'Password123'
            });
            expect(response.status).toBe(201);
            expect(response.body.status).toBe('success');
            expect(response.body.data.email).toBe('test@example.com');
            expect(response.body.data.username).toBe('testuser');
        });
    });
    describe('POST /api/auth/login', () => {
        it('should fail if user does not exist', async () => {
            User_1.UserModel.findByEmail.mockResolvedValueOnce(null);
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/login')
                .send({
                email: 'nonexistent@example.com',
                password: 'Password123'
            });
            expect(response.status).toBe(401);
            expect(response.body.message).toContain('Invalid credentials');
        });
        it('should fail if password is incorrect', async () => {
            User_1.UserModel.findByEmail.mockResolvedValueOnce({
                id: 1,
                email: 'test@example.com',
                username: 'testuser',
                password_hash: await bcrypt_1.default.hash('Password123', 10),
                is_admin: false
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/login')
                .send({
                email: 'test@example.com',
                password: 'WrongPassword'
            });
            expect(response.status).toBe(401);
            expect(response.body.message).toContain('Invalid credentials');
        });
        it('should successfully login and return token', async () => {
            const hashedPassword = await bcrypt_1.default.hash('Password123', 10);
            User_1.UserModel.findByEmail.mockResolvedValueOnce({
                id: 1,
                email: 'test@example.com',
                username: 'testuser',
                password_hash: hashedPassword,
                is_admin: false
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/auth/login')
                .send({
                email: 'test@example.com',
                password: 'Password123'
            });
            expect(response.status).toBe(200);
            expect(response.body.status).toBe('success');
            expect(response.body.data.token).toBeDefined();
            expect(response.body.data.user.email).toBe('test@example.com');
        });
    });
    describe('GET /api/auth/me', () => {
        it('should fail without authorization token', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/auth/me');
            expect(response.status).toBe(401);
            expect(response.body.message).toContain('No authorization header');
        });
        it('should return current user info with valid token', async () => {
            const token = 'valid-jwt-token';
            User_1.UserModel.findById.mockResolvedValueOnce({
                id: 1,
                email: 'test@example.com',
                username: 'testuser',
                is_admin: false
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/auth/me')
                .set('Authorization', `Bearer ${token}`);
            expect(response.status).toBe(200);
            expect(response.body.data.email).toBe('test@example.com');
        });
    });
});
//# sourceMappingURL=auth.test.js.map