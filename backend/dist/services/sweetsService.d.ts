import { Sweet } from '../models/Sweet';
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
export declare const sweetsService: {
    getAll(): Promise<Sweet[]>;
    getById(id: number): Promise<Sweet>;
    search(query: string, category?: string, minPrice?: number, maxPrice?: number): Promise<Sweet[]>;
    create(input: CreateSweetInput, userId: number): Promise<Sweet>;
    update(id: number, input: Partial<CreateSweetInput>, userId: number): Promise<Sweet | null>;
    delete(id: number): Promise<boolean>;
    purchase(id: number, input: PurchaseInput): Promise<Sweet | null>;
    restock(id: number, quantity: number): Promise<Sweet | null>;
};
//# sourceMappingURL=sweetsService.d.ts.map