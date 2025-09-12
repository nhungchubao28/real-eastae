import { useState, useEffect } from 'react';
import CoinGeckoService from '../services/coinGeckoService';

// Hook untuk konversi ETH ke USD dengan update real-time
export const useEthToUsd = (ethAmount, updateInterval = 30000) => {
  const [ethPrice, setEthPrice] = useState(2500); // Default fallback price
  const [usdAmount, setUsdAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch ETH price
  const fetchEthPrice = async () => {
    try {
      setLoading(true);
      setError(null);
      const price = await CoinGeckoService.getEthPrice();
      setEthPrice(price);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message);
      console.error('Error fetching ETH price:', err);
    } finally {
      setLoading(false);
    }
  };

  // Update USD amount when ETH amount or price changes
  useEffect(() => {
    if (ethAmount && ethPrice) {
      setUsdAmount(ethAmount * ethPrice);
    }
  }, [ethAmount, ethPrice]);

  // Initial fetch and setup interval
  useEffect(() => {
    fetchEthPrice();

    const interval = setInterval(fetchEthPrice, updateInterval);
    return () => clearInterval(interval);
  }, [updateInterval]);

  // Manual refresh function
  const refreshPrice = () => {
    fetchEthPrice();
  };

  return {
    ethPrice,
    usdAmount,
    loading,
    error,
    lastUpdated,
    refreshPrice
  };
};

// Hook untuk multiple properties dengan konversi ETH ke USD
export const useMultipleEthToUsd = (properties = [], updateInterval = 30000) => {
  const [ethPrice, setEthPrice] = useState(2500);
  const [convertedProperties, setConvertedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEthPrice = async () => {
    try {
      setLoading(true);
      setError(null);
      const price = await CoinGeckoService.getEthPrice();
      setEthPrice(price);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Convert properties prices when ETH price or properties change
  useEffect(() => {
    if (properties.length > 0 && ethPrice) {
      const converted = properties.map(property => ({
        ...property,
        priceUSD: property.price * ethPrice,
        ethPrice: ethPrice
      }));
      setConvertedProperties(converted);
    }
  }, [properties, ethPrice]);

  useEffect(() => {
    fetchEthPrice();
    const interval = setInterval(fetchEthPrice, updateInterval);
    return () => clearInterval(interval);
  }, [updateInterval]);

  return {
    ethPrice,
    convertedProperties,
    loading,
    error,
    refreshPrice: fetchEthPrice
  };
};

// Utility function untuk format currency
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  if (!amount && amount !== 0) return 'N/A';
  
  // Handle crypto currencies
  if (currency === 'USDT' || currency === 'USDC') {
    return `${Number(amount).toFixed(2)} ${currency}`;
  }
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

// Format ETH amount
export const formatEth = (amount, decimals = 4) => {
  if (!amount && amount !== 0) return 'N/A';
  return `${Number(amount).toFixed(decimals)} ETH`;
};