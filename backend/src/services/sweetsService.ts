import { Sweet, SweetModel } from '../models/Sweet';

export interface CreateSweetInput {
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
}

export interface PurchaseInput {
  quantity: number;
}

export const sweetsService = {
  async getAll() {
    return await SweetModel.findAll();
  },

  async getById(id: number) {
    const sweet = await SweetModel.findById(id);
    if (!sweet) {
      const error = new Error('Sweet not found');
      (error as any).status = 404;
      throw error;
    }
    return sweet;
  },

  async search(query: string, category?: string, minPrice?: number, maxPrice?: number) {
    if (!query && !category && minPrice === undefined && maxPrice === undefined) {
      const error = new Error('At least one search parameter required');
      (error as any).status = 400;
      throw error;
    }

    return await SweetModel.search(query, category, minPrice, maxPrice);
  },

  async create(input: CreateSweetInput, userId: number) {
    if (input.price <= 0) {
      const error = new Error('Price must be greater than 0');
      (error as any).status = 400;
      throw error;
    }

    return await SweetModel.create({
      ...input,
      created_by: userId
    });
  },

  async update(id: number, input: Partial<CreateSweetInput>, userId: number) {
    const sweet = await this.getById(id);

    // Only admin or creator can update
    if (sweet.created_by !== userId) {
      const error = new Error('Not authorized to update this sweet');
      (error as any).status = 403;
      throw error;
    }

    return await SweetModel.update(id, input);
  },

  async delete(id: number) {
    const sweet = await this.getById(id);
    return await SweetModel.delete(id);
  },

  async purchase(id: number, input: PurchaseInput) {
    const sweet = await this.getById(id);

    if (sweet.quantity < input.quantity) {
      const error = new Error('Insufficient stock');
      (error as any).status = 400;
      throw error;
    }

    const updated = await SweetModel.decreaseQuantity(id, input.quantity);
    return updated;
  },

  async restock(id: number, quantity: number) {
    const sweet = await this.getById(id);
    return await SweetModel.increaseQuantity(id, quantity);
  }
};
