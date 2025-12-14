import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User';

export interface RegisterInput {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export const authService = {
  async register(input: RegisterInput) {
    // Validate input
    if (input.password !== input.confirmPassword) {
      const error = new Error('Passwords do not match');
      (error as any).status = 400;
      throw error;
    }

    if (input.password.length < 8) {
      const error = new Error('Password must be at least 8 characters');
      (error as any).status = 400;
      throw error;
    }

    // Check if user exists
    const existingEmail = await UserModel.findByEmail(input.email);
    if (existingEmail) {
      const error = new Error('Email already registered');
      (error as any).status = 400;
      throw error;
    }

    const existingUsername = await UserModel.findByUsername(input.username);
    if (existingUsername) {
      const error = new Error('Username already taken');
      (error as any).status = 400;
      throw error;
    }

    // Hash password
    const passwordHash = await bcrypt.hash(input.password, 10);

    // Create user
    const user = await UserModel.create(input.email, input.username, passwordHash);

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      is_admin: user.is_admin
    };
  },

  async login(input: LoginInput) {
    const user = await UserModel.findByEmail(input.email);
    
    if (!user) {
      const error = new Error('Invalid credentials');
      (error as any).status = 401;
      throw error;
    }

    const passwordMatch = await bcrypt.compare(input.password, user.password_hash!);
    
    if (!passwordMatch) {
      const error = new Error('Invalid credentials');
      (error as any).status = 401;
      throw error;
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, is_admin: user.is_admin },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRY || '24h' }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        is_admin: user.is_admin
      }
    };
  }
};
