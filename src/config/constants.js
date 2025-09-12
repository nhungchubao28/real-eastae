// Payment method data and configurations
import ethLogo from '../images/payment/ethereum-eth-logo.png';
import usdtLogo from '../images/payment/tether-usdt-logo.png';
import usdcLogo from '../images/payment/usd-coin-usdc-logo.png';

export const PAYMENT_METHODS = [
  {
    id: 'eth',
    name: 'Ethereum',
    logo: ethLogo,
    symbol: 'ETH'
  },
  {
    id: 'usdt',
    name: 'USDT',
    logo: usdtLogo,
    symbol: 'USDT'
  },
  {
    id: 'usdc',
    name: 'USDC',
    logo: usdcLogo,
    symbol: 'USDC'
  }
];

export const MARKETPLACE_FEATURES = [
  {
    icon: '⚡',
    title: 'Fast Transactions',
    description: 'Complete payments in minutes, not days',
    animation: { rotate: [0, 10, -10, 0] }
  },
  {
    icon: '💰',
    title: 'Lower Fees',
    description: 'Save money with reduced transaction costs',
    animation: { scale: [1, 1.1, 1] }
  },
  {
    icon: '🔒',
    title: 'Secure & Transparent',
    description: 'Blockchain technology ensures security',
    animation: { y: [0, -10, 0] }
  },
  {
    icon: '🌍',
    title: 'Global Access',
    description: 'Buy from anywhere in the world',
    animation: { rotate: [0, 360] }
  }
];

export const ANIMATION_CONFIG = {
  duration: 2,
  repeat: Infinity,
  repeatDelay: 3
};

export const HERO_ANIMATION = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay: 0.2 }
};