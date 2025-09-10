import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAccount, useBalance, useDisconnect } from 'wagmi';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const { address, isConnected, isConnecting, isDisconnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { disconnect } = useDisconnect();
  const [walletInfo, setWalletInfo] = useState({
    address: null,
    isConnected: false,
    balance: null,
  });

  useEffect(() => {
    setWalletInfo({
      address,
      isConnected,
      balance,
      isConnecting,
      isDisconnected,
    });
  }, [address, isConnected, balance, isConnecting, isDisconnected]);

  const handleDisconnect = () => {
    disconnect();
  };

  const formatAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatBalance = (bal) => {
    if (!bal) return '0';
    return parseFloat(bal.formatted).toFixed(4);
  };

  const value = {
    ...walletInfo,
    disconnect: handleDisconnect,
    formatAddress,
    formatBalance,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};
