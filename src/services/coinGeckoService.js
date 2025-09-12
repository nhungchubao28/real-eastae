const COINGECKO_API_KEY = 'CG-DCuwpfxgS8ViUBimGFfviSZS';
const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';

// Mapping coin IDs for CoinGecko API
const COIN_IDS = {
  ETH: 'ethereum',
  USDT: 'tether',
  USDC: 'usd-coin'
};

class CoinGeckoService {
  static async getCurrentPrices() {
    try {
      const coinIds = Object.values(COIN_IDS).join(',');
      const response = await fetch(
        `${COINGECKO_BASE_URL}/simple/price?ids=${coinIds}&vs_currencies=usd&include_24hr_change=true`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-cg-demo-api-key': COINGECKO_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform data to our format
      return {
        ETH: {
          price: data[COIN_IDS.ETH]?.usd || 0,
          change24h: data[COIN_IDS.ETH]?.usd_24h_change || 0
        },
        USDT: {
          price: data[COIN_IDS.USDT]?.usd || 0,
          change24h: data[COIN_IDS.USDT]?.usd_24h_change || 0
        },
        USDC: {
          price: data[COIN_IDS.USDC]?.usd || 0,
          change24h: data[COIN_IDS.USDC]?.usd_24h_change || 0
        }
      };
    } catch (error) {
      console.error('Error fetching prices from CoinGecko:', error);
      // Return fallback prices if API fails
      return {
        ETH: { price: 2500, change24h: 0 },
        USDT: { price: 1, change24h: 0 },
        USDC: { price: 1, change24h: 0 }
      };
    }
  }

  static async getCoinInfo(coinId) {
    try {
      const response = await fetch(
        `${COINGECKO_BASE_URL}/coins/${COIN_IDS[coinId]}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-cg-demo-api-key': COINGECKO_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        name: data.name,
        symbol: data.symbol.toUpperCase(),
        price: data.market_data?.current_price?.usd || 0,
        change24h: data.market_data?.price_change_percentage_24h || 0,
        marketCap: data.market_data?.market_cap?.usd || 0,
        volume24h: data.market_data?.total_volume?.usd || 0
      };
    } catch (error) {
      console.error(`Error fetching info for ${coinId}:`, error);
      return null;
    }
  }

  // Get market data for multiple coins
  static async getMarketData() {
    try {
      const coinIds = Object.values(COIN_IDS).join(',');
      const response = await fetch(
        `${COINGECKO_BASE_URL}/coins/markets?vs_currency=usd&ids=${coinIds}&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-cg-demo-api-key': COINGECKO_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.map(coin => ({
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h,
        marketCap: coin.market_cap,
        volume24h: coin.total_volume,
        image: coin.image
      }));
    } catch (error) {
      console.error('Error fetching market data:', error);
      return [];
    }
  }

  // Get historical price data
  static async getHistoricalPrices(coinSymbol, days = 7) {
    try {
      const coinId = COIN_IDS[coinSymbol];
      if (!coinId) {
        throw new Error(`Unsupported coin: ${coinSymbol}`);
      }

      const response = await fetch(
        `${COINGECKO_BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-cg-demo-api-key': COINGECKO_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        prices: data.prices.map(([timestamp, price]) => ({
          timestamp: new Date(timestamp),
          price
        })),
        marketCaps: data.market_caps.map(([timestamp, marketCap]) => ({
          timestamp: new Date(timestamp),
          marketCap
        })),
        volumes: data.total_volumes.map(([timestamp, volume]) => ({
          timestamp: new Date(timestamp),
          volume
        }))
      };
    } catch (error) {
      console.error(`Error fetching historical data for ${coinSymbol}:`, error);
      return null;
    }
  }

  // Convert ETH amount to USD
  static async convertEthToUsd(ethAmount) {
    try {
      const prices = await this.getCurrentPrices();
      const ethPrice = prices.ETH.price;
      return ethAmount * ethPrice;
    } catch (error) {
      console.error('Error converting ETH to USD:', error);
      return ethAmount * 2500; // Fallback price
    }
  }

  // Get only ETH price (optimized for frequent calls)
  static async getEthPrice() {
    try {
      const response = await fetch(
        `${COINGECKO_BASE_URL}/simple/price?ids=${COIN_IDS.ETH}&vs_currencies=usd`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-cg-demo-api-key': COINGECKO_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data[COIN_IDS.ETH]?.usd || 2500; // Fallback price
    } catch (error) {
      console.error('Error fetching ETH price:', error);
      return 2500; // Fallback price
    }
  }

  // Ping API to check status
  static async ping() {
    try {
      const response = await fetch(
        `${COINGECKO_BASE_URL}/ping`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-cg-demo-api-key': COINGECKO_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.gecko_says === "(V3) To the Moon!";
    } catch (error) {
      console.error('Error pinging CoinGecko API:', error);
      return false;
    }
  }
}

export default CoinGeckoService;
