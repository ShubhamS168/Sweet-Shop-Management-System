"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sweetsController = void 0;
const sweetsService_1 = require("../services/sweetsService");
exports.sweetsController = {
    async getAll(req, res) {
        try {
            const sweets = await sweetsService_1.sweetsService.getAll();
            res.status(200).json({
                status: 'success',
                data: sweets
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async getById(req, res) {
        try {
            const sweet = await sweetsService_1.sweetsService.getById(parseInt(req.params.id));
            res.status(200).json({
                status: 'success',
                data: sweet
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async search(req, res) {
        try {
            const { query, category, minPrice, maxPrice } = req.query;
            const sweets = await sweetsService_1.sweetsService.search(query, category, minPrice ? parseFloat(minPrice) : undefined, maxPrice ? parseFloat(maxPrice) : undefined);
            res.status(200).json({
                status: 'success',
                data: sweets
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async create(req, res) {
        try {
            const sweet = await sweetsService_1.sweetsService.create(req.body, req.user.id);
            res.status(201).json({
                status: 'success',
                message: 'Sweet created successfully',
                data: sweet
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async update(req, res) {
        try {
            const sweet = await sweetsService_1.sweetsService.update(parseInt(req.params.id), req.body, req.user.id);
            res.status(200).json({
                status: 'success',
                message: 'Sweet updated successfully',
                data: sweet
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async delete(req, res) {
        try {
            await sweetsService_1.sweetsService.delete(parseInt(req.params.id));
            res.status(200).json({
                status: 'success',
                message: 'Sweet deleted successfully'
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async purchase(req, res) {
        try {
            const sweet = await sweetsService_1.sweetsService.purchase(parseInt(req.params.id), req.body);
            res.status(200).json({
                status: 'success',
                message: 'Purchase successful',
                data: sweet
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    },
    async restock(req, res) {
        try {
            const sweet = await sweetsService_1.sweetsService.restock(parseInt(req.params.id), req.body.quantity);
            res.status(200).json({
                status: 'success',
                message: 'Restock successful',
                data: sweet
            });
        }
        catch (error) {
            res.status(error.status || 500).json({
                status: 'fail',
                message: error.message
            });
        }
    }
};
//# sourceMappingURL=sweetsController.js.map