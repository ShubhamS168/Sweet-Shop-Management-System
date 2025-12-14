import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { authService } from '../services/authService';
import { UserModel } from '../models/User';

export const authController = {
  async register(req: AuthRequest, res: Response) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({
        status: 'success',
        message: 'User registered successfully',
        data: user
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async login(req: AuthRequest, res: Response) {
    try {
      const result = await authService.login(req.body);
      res.status(200).json({
        status: 'success',
        message: 'Login successful',
        data: result
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  },

  async getMe(req: AuthRequest, res: Response) {
    try {
      const user = await UserModel.findById(req.user.id);
      res.status(200).json({
        status: 'success',
        data: user
      });
    } catch (error: any) {
      res.status(error.status || 500).json({
        status: 'fail',
        message: error.message
      });
    }
  }
};
