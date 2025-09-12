import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
  baseSepolia,
  sepolia,
} from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Pro House Real Estate',
  projectId: 'YOUR_PROJECT_ID', // Get this from https://cloud.walletconnect.com
  chains: [
    sepolia,
    baseSepolia,
  ],
  ssr: false, // If your dApp uses server side rendering (SSR)
});
