import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const sweetsController: {
    getAll(req: AuthRequest, res: Response): Promise<void>;
    getById(req: AuthRequest, res: Response): Promise<void>;
    search(req: AuthRequest, res: Response): Promise<void>;
    create(req: AuthRequest, res: Response): Promise<void>;
    update(req: AuthRequest, res: Response): Promise<void>;
    delete(req: AuthRequest, res: Response): Promise<void>;
    purchase(req: AuthRequest, res: Response): Promise<void>;
    restock(req: AuthRequest, res: Response): Promise<void>;
};
//# sourceMappingURL=sweetsController.d.ts.map