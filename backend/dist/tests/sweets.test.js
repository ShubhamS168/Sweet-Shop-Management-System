"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const Sweet_1 = require("../models/Sweet");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
jest.mock('../models/Sweet');
const VALID_TOKEN = jsonwebtoken_1.default.sign({ id: 1, email: 'test@example.com', is_admin: false }, process.env.JWT_SECRET || 'test-secret');
const ADMIN_TOKEN = jsonwebtoken_1.default.sign({ id: 2, email: 'admin@example.com', is_admin: true }, process.env.JWT_SECRET || 'test-secret');
describe('Sweets Management Endpoints - TDD', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    describe('GET /api/sweets', () => {
        it('should fail without authentication', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/sweets');
            expect(response.status).toBe(401);
        });
        it('should return all sweets when authenticated', async () => {
            const mockSweets = [
                {
                    id: 1,
                    name: 'Chocolate Cake',
                    category: 'Cakes',
                    price: 15.99,
                    quantity: 10
                },
                {
                    id: 2,
                    name: 'Candy',
                    category: 'Candies',
                    price: 5.99,
                    quantity: 20
                }
            ];
            Sweet_1.SweetModel.findAll.mockResolvedValueOnce(mockSweets);
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/sweets')
                .set('Authorization', `Bearer ${VALID_TOKEN}`);
            expect(response.status).toBe(200);
            expect(response.body.status).toBe('success');
            expect(response.body.data).toHaveLength(2);
            expect(response.body.data.name).toBe('Chocolate Cake');
        });
    });
    describe('POST /api/sweets', () => {
        it('should fail without authentication', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets')
                .send({
                name: 'New Sweet',
                category: 'Cakes',
                price: 10.99,
                quantity: 5
            });
            expect(response.status).toBe(401);
        });
        it('should fail with invalid price', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets')
                .set('Authorization', `Bearer ${VALID_TOKEN}`)
                .send({
                name: 'New Sweet',
                category: 'Cakes',
                price: -5,
                quantity: 5
            });
            expect(response.status).toBe(400);
            expect(response.body.message).toContain('greater than 0');
        });
        it('should create sweet with valid data', async () => {
            const newSweet = {
                id: 3,
                name: 'New Sweet',
                category: 'Cakes',
                price: 10.99,
                quantity: 5,
                created_by: 1
            };
            Sweet_1.SweetModel.create.mockResolvedValueOnce(newSweet);
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets')
                .set('Authorization', `Bearer ${VALID_TOKEN}`)
                .send({
                name: 'New Sweet',
                category: 'Cakes',
                price: 10.99,
                quantity: 5
            });
            expect(response.status).toBe(201);
            expect(response.body.data.name).toBe('New Sweet');
        });
    });
    describe('GET /api/sweets/search', () => {
        it('should search by name', async () => {
            const mockResults = [
                {
                    id: 1,
                    name: 'Chocolate Cake',
                    category: 'Cakes',
                    price: 15.99,
                    quantity: 10
                }
            ];
            Sweet_1.SweetModel.search.mockResolvedValueOnce(mockResults);
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/sweets/search?query=Chocolate')
                .set('Authorization', `Bearer ${VALID_TOKEN}`);
            expect(response.status).toBe(200);
            expect(response.body.data).toHaveLength(1);
        });
        it('should search by price range', async () => {
            const mockResults = [
                {
                    id: 2,
                    name: 'Candy',
                    category: 'Candies',
                    price: 5.99,
                    quantity: 20
                }
            ];
            Sweet_1.SweetModel.search.mockResolvedValueOnce(mockResults);
            const response = await (0, supertest_1.default)(app_1.default)
                .get('/api/sweets/search?query=&minPrice=3&maxPrice=8')
                .set('Authorization', `Bearer ${VALID_TOKEN}`);
            expect(response.status).toBe(200);
        });
    });
    describe('PUT /api/sweets/:id', () => {
        it('should update sweet', async () => {
            const updatedSweet = {
                id: 1,
                name: 'Updated Sweet',
                category: 'Cakes',
                price: 18.99,
                quantity: 10
            };
            Sweet_1.SweetModel.findById.mockResolvedValueOnce({
                id: 1,
                created_by: 1
            });
            Sweet_1.SweetModel.update.mockResolvedValueOnce(updatedSweet);
            const response = await (0, supertest_1.default)(app_1.default)
                .put('/api/sweets/1')
                .set('Authorization', `Bearer ${VALID_TOKEN}`)
                .send({
                name: 'Updated Sweet',
                price: 18.99
            });
            expect(response.status).toBe(200);
            expect(response.body.data.name).toBe('Updated Sweet');
        });
    });
    describe('DELETE /api/sweets/:id', () => {
        it('should fail without admin role', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .delete('/api/sweets/1')
                .set('Authorization', `Bearer ${VALID_TOKEN}`);
            expect(response.status).toBe(403);
        });
        it('should delete sweet as admin', async () => {
            Sweet_1.SweetModel.findById.mockResolvedValueOnce({
                id: 1
            });
            Sweet_1.SweetModel.delete.mockResolvedValueOnce(true);
            const response = await (0, supertest_1.default)(app_1.default)
                .delete('/api/sweets/1')
                .set('Authorization', `Bearer ${ADMIN_TOKEN}`);
            expect(response.status).toBe(200);
            expect(response.body.status).toBe('success');
        });
    });
    describe('POST /api/sweets/:id/purchase', () => {
        it('should fail if quantity exceeds stock', async () => {
            Sweet_1.SweetModel.findById.mockResolvedValueOnce({
                id: 1,
                name: 'Sweet',
                quantity: 2
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets/1/purchase')
                .set('Authorization', `Bearer ${VALID_TOKEN}`)
                .send({ quantity: 5 });
            expect(response.status).toBe(400);
            expect(response.body.message).toContain('Insufficient stock');
        });
        it('should successfully purchase sweet', async () => {
            const mockSweet = {
                id: 1,
                name: 'Sweet',
                quantity: 5
            };
            Sweet_1.SweetModel.findById.mockResolvedValueOnce(mockSweet);
            Sweet_1.SweetModel.decreaseQuantity.mockResolvedValueOnce({
                ...mockSweet,
                quantity: 3
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets/1/purchase')
                .set('Authorization', `Bearer ${VALID_TOKEN}`)
                .send({ quantity: 2 });
            expect(response.status).toBe(200);
            expect(response.body.data.quantity).toBe(3);
        });
    });
    describe('POST /api/sweets/:id/restock', () => {
        it('should fail without admin role', async () => {
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets/1/restock')
                .set('Authorization', `Bearer ${VALID_TOKEN}`)
                .send({ quantity: 10 });
            expect(response.status).toBe(403);
        });
        it('should restock sweet as admin', async () => {
            const mockSweet = {
                id: 1,
                name: 'Sweet',
                quantity: 5
            };
            Sweet_1.SweetModel.findById.mockResolvedValueOnce(mockSweet);
            Sweet_1.SweetModel.increaseQuantity.mockResolvedValueOnce({
                ...mockSweet,
                quantity: 15
            });
            const response = await (0, supertest_1.default)(app_1.default)
                .post('/api/sweets/1/restock')
                .set('Authorization', `Bearer ${ADMIN_TOKEN}`)
                .send({ quantity: 10 });
            expect(response.status).toBe(200);
            expect(response.body.data.quantity).toBe(15);
        });
    });
});
//# sourceMappingURL=sweets.test.js.map