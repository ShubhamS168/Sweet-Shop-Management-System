export interface Sweet {
    id?: number;
    name: string;
    category: string;
    price: number;
    quantity: number;
    description?: string;
    created_by?: number;
    created_at?: Date;
    updated_at?: Date;
}
export declare const SweetModel: {
    findAll(): Promise<Sweet[]>;
    findById(id: number): Promise<Sweet | null>;
    search(query: string, category?: string, minPrice?: number, maxPrice?: number): Promise<Sweet[]>;
    create(sweet: Sweet): Promise<Sweet>;
    update(id: number, sweet: Partial<Sweet>): Promise<Sweet | null>;
    delete(id: number): Promise<boolean>;
    decreaseQuantity(id: number, amount: number): Promise<Sweet | null>;
    increaseQuantity(id: number, amount: number): Promise<Sweet | null>;
};
//# sourceMappingURL=Sweet.d.ts.map