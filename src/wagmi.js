import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
  sepolia,
} from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Pro House - Real Estate',
  projectId: process.env.REACT_APP_WALLETCONNECT_PROJECT_ID || '3edb0ee565402a16259f5dabb5c427ff',
  chains: [sepolia],
  ssr: false,
});
