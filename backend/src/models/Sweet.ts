import pool from '../database/connection';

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

export const SweetModel = {
  async findAll(): Promise<Sweet[]> {
    const result = await pool.query(
      'SELECT * FROM sweets ORDER BY created_at DESC'
    );
    return result.rows;
  },

  async findById(id: number): Promise<Sweet | null> {
    const result = await pool.query(
      'SELECT * FROM sweets WHERE id = $1',
      [id]
    );
    return result.rows || null;
  },

  async search(query: string, category?: string, minPrice?: number, maxPrice?: number): Promise<Sweet[]> {
    let sql = 'SELECT * FROM sweets WHERE LOWER(name) LIKE LOWER($1)';
    const params: any[] = [`%${query}%`];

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

    const result = await pool.query(sql, params);
    return result.rows;
  },

  async create(sweet: Sweet): Promise<Sweet> {
    const result = await pool.query(
      'INSERT INTO sweets (name, category, price, quantity, description, created_by) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [sweet.name, sweet.category, sweet.price, sweet.quantity, sweet.description, sweet.created_by]
    );
    return result.rows;
  },

  async update(id: number, sweet: Partial<Sweet>): Promise<Sweet | null> {
    const updates: string[] = [];
    const values: any[] = [id];
    let paramCount = 2;

    Object.entries(sweet).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'created_by' && value !== undefined) {
        updates.push(`${key} = $${paramCount}`);
        values.push(value);
        paramCount++;
      }
    });

    if (updates.length === 0) return await this.findById(id);

    const result = await pool.query(
      `UPDATE sweets SET ${updates.join(', ')}, updated_at = NOW() WHERE id = $1 RETURNING *`,
      values
    );

    return result.rows || null;
  },

  async delete(id: number): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM sweets WHERE id = $1',
      [id]
    );
    return result.rowCount > 0;
  },

  async decreaseQuantity(id: number, amount: number): Promise<Sweet | null> {
    const result = await pool.query(
      'UPDATE sweets SET quantity = quantity - $1 WHERE id = $2 AND quantity >= $1 RETURNING *',
      [amount, id]
    );
    return result.rows || null;
  },

  async increaseQuantity(id: number, amount: number): Promise<Sweet | null> {
    const result = await pool.query(
      'UPDATE sweets SET quantity = quantity + $1 WHERE id = $2 RETURNING *',
      [amount, id]
    );
    return result.rows || null;
  }
};
