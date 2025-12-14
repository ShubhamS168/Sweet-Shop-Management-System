import pool from '../database/connection';

export interface User {
  id?: number;
  email: string;
  username: string;
  password_hash?: string;
  is_admin?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export const UserModel = {
  async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows || null;
  },

  async findByUsername(username: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    return result.rows || null;
  },

  async create(email: string, username: string, passwordHash: string): Promise<User> {
    const result = await pool.query(
      'INSERT INTO users (email, username, password_hash) VALUES ($1, $2, $3) RETURNING id, email, username, is_admin, created_at',
      [email, username, passwordHash]
    );
    return result.rows;
  },

  async findById(id: number): Promise<User | null> {
    const result = await pool.query(
      'SELECT id, email, username, is_admin, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows || null;
  }
};
