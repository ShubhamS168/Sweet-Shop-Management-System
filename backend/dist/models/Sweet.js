"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SweetModel = void 0;
const connection_1 = __importDefault(require("../database/connection"));
exports.SweetModel = {
    async findAll() {
        const result = await connection_1.default.query('SELECT * FROM sweets ORDER BY created_at DESC');
        return result.rows;
    },
    async findById(id) {
        const result = await connection_1.default.query('SELECT * FROM sweets WHERE id = $1', [id]);
        return result.rows || null;
    },
    async search(query, category, minPrice, maxPrice) {
        let sql = 'SELECT * FROM sweets WHERE LOWER(name) LIKE LOWER($1)';
        const params = [`%${query}%`];
        if (category) {
            sql += ` AND LOWER(category) = LOWER($${params.length + 1})`;
            params.push(category);
        }
        if (minPrice !== undefined) {
            sql += ` AND price >= $${params.length + 1}`;
            params.push(minPrice);
        }
        if (maxPrice !== undefined) {
            sql += ` AND price <= $${params.length + 1}`;
            params.push(maxPrice);
        }
        const result = await connection_1.default.query(sql, params);
        return result.rows;
    },
    async create(sweet) {
        const result = await connection_1.default.query('INSERT INTO sweets (name, category, price, quantity, description, created_by) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *', [sweet.name, sweet.category, sweet.price, sweet.quantity, sweet.description, sweet.created_by]);
        return result.rows;
    },
    async update(id, sweet) {
        const updates = [];
        const values = [id];
        let paramCount = 2;
        Object.entries(sweet).forEach(([key, value]) => {
            if (key !== 'id' && key !== 'created_by' && value !== undefined) {
                updates.push(`${key} = $${paramCount}`);
                values.push(value);
                paramCount++;
            }
        });
        if (updates.length === 0)
            return await this.findById(id);
        const result = await connection_1.default.query(`UPDATE sweets SET ${updates.join(', ')}, updated_at = NOW() WHERE id = $1 RETURNING *`, values);
        return result.rows || null;
    },
    async delete(id) {
        const result = await connection_1.default.query('DELETE FROM sweets WHERE id = $1', [id]);
        return result.rowCount > 0;
    },
    async decreaseQuantity(id, amount) {
        const result = await connection_1.default.query('UPDATE sweets SET quantity = quantity - $1 WHERE id = $2 AND quantity >= $1 RETURNING *', [amount, id]);
        return result.rows || null;
    },
    async increaseQuantity(id, amount) {
        const result = await connection_1.default.query('UPDATE sweets SET quantity = quantity + $1 WHERE id = $2 RETURNING *', [amount, id]);
        return result.rows || null;
    }
};
//# sourceMappingURL=Sweet.js.map