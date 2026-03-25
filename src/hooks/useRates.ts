import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import type { Rate, ApiResponse } from '../types/rate';

const API_URL = 'http://localhost:3000/api/rates';

export const useRates = () => {
  const [rates, setRates] = useState<Rate[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get<ApiResponse>(API_URL, {
        timeout: 5000,
      });
      
      setRates(response.data.rates);
      setLastUpdated(response.data.lastUpdated);
    } catch (err) {
      console.error('Error fetching rates:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
      
      // Fallback to mock data if API fails
      const mockRates: Rate[] = [
        {
          id: 1,
          type: 'oficial',
          name: 'Dólar Oficial',
          buy: 6.92,
          sell: 7.02,
          currency: 'USD',
          lastUpdated: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          type: 'paralelo',
          name: 'Dólar Paralelo',
          buy: 6.87,
          sell: 7.07,
          currency: 'USD',
          lastUpdated: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          type: 'banco_bnb',
          name: 'Banco BNB',
          buy: 6.91,
          sell: 7.03,
          currency: 'USD',
          lastUpdated: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 4,
          type: 'banco_bisa',
          name: 'Banco Bisa',
          buy: 6.93,
          sell: 7.05,
          currency: 'USD',
          lastUpdated: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      
      setRates(mockRates);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
    
    // Refresh every 5 minutes
    const interval = setInterval(fetchRates, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [fetchRates]);

  const refreshRates = async () => {
    await fetchRates();
  };

  return {
    rates,
    lastUpdated,
    loading,
    error,
    refreshRates,
  };
};