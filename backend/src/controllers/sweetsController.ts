import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { sweetsService } from '../services/sweetsService';

export const sweetsController = {
  async getAll(req: AuthRequest, res: Response) {
    try {
      const sweets = await sweetsService.getAll();
      res.status(200).json({
        status: 'success',
        data: sweets
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async getById(req: AuthRequest, res: Response) {
    try {
      const sweet = await sweetsService.getById(parseInt(req.params.id));
      res.status(200).json({
        status: 'success',
        data: sweet
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async search(req: AuthRequest, res: Response) {
    try {
      const { query, category, minPrice, maxPrice } = req.query;
      const sweets = await sweetsService.search(
        query as string,
        category as string,
        minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice ? parseFloat(maxPrice as string) : undefined
      );
      res.status(200).json({
        status: 'success',
        data: sweets
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async create(req: AuthRequest, res: Response) {
    try {
      const sweet = await sweetsService.create(req.body, req.user.id);
      res.status(201).json({
        status: 'success',
        message: 'Sweet created successfully',
        data: sweet
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async update(req: AuthRequest, res: Response) {
    try {
      const sweet = await sweetsService.update(
        parseInt(req.params.id),
        req.body,
        req.user.id
      );
      res.status(200).json({
        status: 'success',
        message: 'Sweet updated successfully',
        data: sweet
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async delete(req: AuthRequest, res: Response) {
    try {
      await sweetsService.delete(parseInt(req.params.id));
      res.status(200).json({
        status: 'success',
        message: 'Sweet deleted successfully'
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async purchase(req: AuthRequest, res: Response) {
    try {
      const sweet = await sweetsService.purchase(
        parseInt(req.params.id),
        req.body
      );
      res.status(200).json({
        status: 'success',
        message: 'Purchase successful',
        data: sweet
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async restock(req: AuthRequest, res: Response) {
    try {
      const sweet = await sweetsService.restock(
        parseInt(req.params.id),
        req.body.quantity
      );
      res.status(200).json({
        status: 'success',
        message: 'Restock successful',
        data: sweet
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  }
};
