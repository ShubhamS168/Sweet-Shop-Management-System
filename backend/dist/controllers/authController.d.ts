import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const authController: {
    register(req: AuthRequest, res: Response): Promise<void>;
    login(req: AuthRequest, res: Response): Promise<void>;
    getMe(req: AuthRequest, res: Response): Promise<void>;
};
//# sourceMappingURL=authController.d.ts.map