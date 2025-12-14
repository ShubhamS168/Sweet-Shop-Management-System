import React, { createContext, useState, useCallback } from 'react';
import { sweetsAPI } from '../services/api';

export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  created_by?: number;
}

interface SweetsContextType {
  sweets: Sweet[];
  loading: boolean;
  error: string | null;
  fetchSweets: () => Promise<void>;
  searchSweets: (query: string, category?: string, minPrice?: number, maxPrice?: number) => Promise<void>;
  addSweet: (data: any) => Promise<void>;
  updateSweet: (id: number, data: any) => Promise<void>;
  deleteSweet: (id: number) => Promise<void>;
  purchaseSweet: (id: number, quantity: number) => Promise<void>;
  restockSweet: (id: number, quantity: number) => Promise<void>;
}

export const SweetsContext = createContext<SweetsContextType | undefined>(undefined);

export const SweetsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSweets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await sweetsAPI.getAll();
      setSweets(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch sweets');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchSweets = useCallback(async (query: string, category?: string, minPrice?: number, maxPrice?: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await sweetsAPI.search(query, category, minPrice, maxPrice);
      setSweets(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }, []);

  const addSweet = useCallback(async (data: any) => {
    setLoading(true);
    try {
      const response = await sweetsAPI.create(data);
      setSweets([...sweets, response.data.data]);
    } catch (err: any) {
      throw err.response?.data?.message || 'Failed to add sweet';
    } finally {
      setLoading(false);
    }
  }, [sweets]);

  const updateSweet = useCallback(async (id: number, data: any) => {
    setLoading(true);
    try {
      const response = await sweetsAPI.update(id, data);
      setSweets(sweets.map(s => s.id === id ? response.data.data : s));
    } catch (err: any) {
      throw err.response?.data?.message || 'Failed to update sweet';
    } finally {
      setLoading(false);
    }
  }, [sweets]);

  const deleteSweet = useCallback(async (id: number) => {
    setLoading(true);
    try {
      await sweetsAPI.delete(id);
      setSweets(sweets.filter(s => s.id !== id));
    } catch (err: any) {
      throw err.response?.data?.message || 'Failed to delete sweet';
    } finally {
      setLoading(false);
    }
  }, [sweets]);

  const purchaseSweet = useCallback(async (id: number, quantity: number) => {
    try {
      const response = await sweetsAPI.purchase(id, quantity);
      setSweets(sweets.map(s => s.id === id ? response.data.data : s));
    } catch (err: any) {
      throw err.response?.data?.message || 'Purchase failed';
    }
  }, [sweets]);

  const restockSweet = useCallback(async (id: number, quantity: number) => {
    try {
      const response = await sweetsAPI.restock(id, quantity);
      setSweets(sweets.map(s => s.id === id ? response.data.data : s));
    } catch (err: any) {
      throw err.response?.data?.message || 'Restock failed';
    }
  }, [sweets]);

  return (
    <SweetsContext.Provider
      value={{
        sweets,
        loading,
        error,
        fetchSweets,
        searchSweets,
        addSweet,
        updateSweet,
        deleteSweet,
        purchaseSweet,
        restockSweet,
      }}
    >
      {children}
    </SweetsContext.Provider>
  );
};
