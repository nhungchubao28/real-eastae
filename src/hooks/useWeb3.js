import { useAccount, useBalance, useSignMessage, useSendTransaction } from 'wagmi';
import { parseEther } from 'viem';

export const useWeb3 = () => {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { signMessage } = useSignMessage();
  const { sendTransaction } = useSendTransaction();

  // Sign a message
  const signMessageAsync = async (message) => {
    try {
      const signature = await signMessage({ message });
      return signature;
    } catch (error) {
      console.error('Error signing message:', error);
      throw error;
    }
  };

  // Send ETH transaction
  const sendETH = async (to, amount) => {
    try {
      const result = await sendTransaction({
        to,
        value: parseEther(amount.toString()),
      });
      return result;
    } catch (error) {
      console.error('Error sending transaction:', error);
      throw error;
    }
  };

  // Check if user has sufficient balance
  const hasSufficientBalance = (requiredAmount) => {
    if (!balance) return false;
    return parseFloat(balance.formatted) >= requiredAmount;
  };

  // Format currency values
  const formatCurrency = (amount, decimals = 4) => {
    return parseFloat(amount).toFixed(decimals);
  };

  return {
    address,
    isConnected,
    balance,
    signMessageAsync,
    sendETH,
    hasSufficientBalance,
    formatCurrency,
  };
};
