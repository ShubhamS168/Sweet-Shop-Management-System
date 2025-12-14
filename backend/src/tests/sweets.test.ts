import request from 'supertest';
import app from '../app';
import { SweetModel } from '../models/Sweet';
import jwt from 'jsonwebtoken';

jest.mock('../models/Sweet');

const VALID_TOKEN = jwt.sign(
  { id: 1, email: 'test@example.com', is_admin: false },
  process.env.JWT_SECRET || 'test-secret'
);

const ADMIN_TOKEN = jwt.sign(
  { id: 2, email: 'admin@example.com', is_admin: true },
  process.env.JWT_SECRET || 'test-secret'
);

describe('Sweets Management Endpoints - TDD', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/sweets', () => {
    it('should fail without authentication', async () => {
      const response = await request(app)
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

      (SweetModel.findAll as jest.Mock).mockResolvedValueOnce(mockSweets);

      const response = await request(app)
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
      const response = await request(app)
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
      const response = await request(app)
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

      (SweetModel.create as jest.Mock).mockResolvedValueOnce(newSweet);

      const response = await request(app)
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

      (SweetModel.search as jest.Mock).mockResolvedValueOnce(mockResults);

      const response = await request(app)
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

      (SweetModel.search as jest.Mock).mockResolvedValueOnce(mockResults);

      const response = await request(app)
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

      (SweetModel.findById as jest.Mock).mockResolvedValueOnce({
        id: 1,
        created_by: 1
      });
      (SweetModel.update as jest.Mock).mockResolvedValueOnce(updatedSweet);

      const response = await request(app)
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
      const response = await request(app)
        .delete('/api/sweets/1')
        .set('Authorization', `Bearer ${VALID_TOKEN}`);

      expect(response.status).toBe(403);
    });

    it('should delete sweet as admin', async () => {
      (SweetModel.findById as jest.Mock).mockResolvedValueOnce({
        id: 1
      });
      (SweetModel.delete as jest.Mock).mockResolvedValueOnce(true);

      const response = await request(app)
        .delete('/api/sweets/1')
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    it('should fail if quantity exceeds stock', async () => {
      (SweetModel.findById as jest.Mock).mockResolvedValueOnce({
        id: 1,
        name: 'Sweet',
        quantity: 2
      });

      const response = await request(app)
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

      (SweetModel.findById as jest.Mock).mockResolvedValueOnce(mockSweet);
      (SweetModel.decreaseQuantity as jest.Mock).mockResolvedValueOnce({
        ...mockSweet,
        quantity: 3
      });

      const response = await request(app)
        .post('/api/sweets/1/purchase')
        .set('Authorization', `Bearer ${VALID_TOKEN}`)
        .send({ quantity: 2 });

      expect(response.status).toBe(200);
      expect(response.body.data.quantity).toBe(3);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    it('should fail without admin role', async () => {
      const response = await request(app)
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

      (SweetModel.findById as jest.Mock).mockResolvedValueOnce(mockSweet);
      (SweetModel.increaseQuantity as jest.Mock).mockResolvedValueOnce({
        ...mockSweet,
        quantity: 15
      });

      const response = await request(app)
        .post('/api/sweets/1/restock')
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`)
        .send({ quantity: 10 });

      expect(response.status).toBe(200);
      expect(response.body.data.quantity).toBe(15);
    });
  });
});
