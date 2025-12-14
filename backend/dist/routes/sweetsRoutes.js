"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const sweetsController_1 = require("../controllers/sweetsController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
router.get('/', authMiddleware_1.authenticate, sweetsController_1.sweetsController.getAll);
router.get('/search', authMiddleware_1.authenticate, sweetsController_1.sweetsController.search);
router.get('/:id', authMiddleware_1.authenticate, sweetsController_1.sweetsController.getById);
router.post('/', authMiddleware_1.authenticate, sweetsController_1.sweetsController.create);
router.put('/:id', authMiddleware_1.authenticate, sweetsController_1.sweetsController.update);
router.delete('/:id', authMiddleware_1.authenticate, authMiddleware_1.isAdmin, sweetsController_1.sweetsController.delete);
router.post('/:id/purchase', authMiddleware_1.authenticate, sweetsController_1.sweetsController.purchase);
router.post('/:id/restock', authMiddleware_1.authenticate, authMiddleware_1.isAdmin, sweetsController_1.sweetsController.restock);
exports.default = router;
//# sourceMappingURL=sweetsRoutes.js.map