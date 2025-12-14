"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sweetsService = void 0;
const Sweet_1 = require("../models/Sweet");
exports.sweetsService = {
    async getAll() {
        return await Sweet_1.SweetModel.findAll();
    },
    async getById(id) {
        const sweet = await Sweet_1.SweetModel.findById(id);
        if (!sweet) {
            const error = new Error('Sweet not found');
            error.status = 404;
            throw error;
        }
        return sweet;
    },
    async search(query, category, minPrice, maxPrice) {
        if (!query && !category && minPrice === undefined && maxPrice === undefined) {
            const error = new Error('At least one search parameter required');
            error.status = 400;
            throw error;
        }
        return await Sweet_1.SweetModel.search(query, category, minPrice, maxPrice);
    },
    async create(input, userId) {
        if (input.price <= 0) {
            const error = new Error('Price must be greater than 0');
            error.status = 400;
            throw error;
        }
        return await Sweet_1.SweetModel.create({
            ...input,
            created_by: userId
        });
    },
    async update(id, input, userId) {
        const sweet = await this.getById(id);
        // Only admin or creator can update
        if (sweet.created_by !== userId) {
            const error = new Error('Not authorized to update this sweet');
            error.status = 403;
            throw error;
        }
        return await Sweet_1.SweetModel.update(id, input);
    },
    async delete(id) {
        const sweet = await this.getById(id);
        return await Sweet_1.SweetModel.delete(id);
    },
    async purchase(id, input) {
        const sweet = await this.getById(id);
        if (sweet.quantity < input.quantity) {
            const error = new Error('Insufficient stock');
            error.status = 400;
            throw error;
        }
        const updated = await Sweet_1.SweetModel.decreaseQuantity(id, input.quantity);
        return updated;
    },
    async restock(id, quantity) {
        const sweet = await this.getById(id);
        return await Sweet_1.SweetModel.increaseQuantity(id, quantity);
    }
};
//# sourceMappingURL=sweetsService.js.map