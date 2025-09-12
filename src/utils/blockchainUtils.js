import { toast } from 'react-toastify';
import { BLOCKCHAIN_CONFIG, TOAST_CONFIG, SUCCESS_TOAST_CONFIG } from '../data/propertyData';

export const handleBlockchainTransaction = async (purchaseData, setIsProcessing, setTxStatus) => {
  const { amount, paymentMethod, tokens } = purchaseData;
  
  if (!window.ethereum) {
    toast.error('Please install MetaMask to make blockchain transactions!', TOAST_CONFIG);
    return false;
  }

  try {
    setIsProcessing(true);
    setTxStatus('pending');
    
    toast.info('🔄 Processing transaction... Please confirm in MetaMask.', {
      ...TOAST_CONFIG,
      autoClose: 3000,
    });
    
    // Request account access
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    
    // Get the user's account
    const accounts = await window.ethereum.request({ method: 'eth_accounts' });
    const userAccount = accounts[0];
    
    // Convert amount to Wei (for ETH)
    const amountInWei = Math.floor(parseFloat(amount) * 1e18);
    
    // Prepare transaction
    const transactionParameters = {
      to: BLOCKCHAIN_CONFIG.recipientAddress,
      from: userAccount,
      value: `0x${amountInWei.toString(16)}`,
      gas: BLOCKCHAIN_CONFIG.gasLimit,
      gasPrice: BLOCKCHAIN_CONFIG.gasPrice,
    };
    
    // Send transaction
    const txHashResult = await window.ethereum.request({
      method: 'eth_sendTransaction',
      params: [transactionParameters],
    });
    
    setTxStatus('success');
    
    // Show success toast with transaction details
    const ToastContent = () => (
      <div>
        <div style={{ fontWeight: '600', marginBottom: '8px' }}>
          🎉 Transaction Successful!
        </div>
        <div style={{ fontSize: '12px', marginBottom: '8px' }}>
          You purchased {tokens} tokens for {amount} {paymentMethod}
        </div>
        <div style={{ fontSize: '11px', color: '#888' }}>
          TX: {txHashResult.slice(0, 10)}...{txHashResult.slice(-8)}
        </div>
        <a 
          href={`${BLOCKCHAIN_CONFIG.etherscanBaseUrl}${txHashResult}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ 
            color: '#4f46e5', 
            textDecoration: 'none',
            fontSize: '12px',
            display: 'block',
            marginTop: '4px'
          }}
        >
          View on Etherscan →
        </a>
      </div>
    );
    
    toast.success(<ToastContent />, SUCCESS_TOAST_CONFIG);
    
    return { success: true, txHash: txHashResult };
    
  } catch (error) {
    console.error('Transaction error:', error);
    setTxStatus('failed');
    
    let errorMessage = 'Transaction failed. Please try again.';
    if (error.code === 4001) {
      errorMessage = 'Transaction cancelled by user.';
    } else if (error.code === -32603) {
      errorMessage = 'Insufficient funds for transaction.';
    }
    
    toast.error(errorMessage, TOAST_CONFIG);
    return { success: false, error };
    
  } finally {
    setIsProcessing(false);
    // Reset transaction status after 3 seconds
    setTimeout(() => setTxStatus(''), 3000);
  }
};

export const validateEthereumAvailability = () => {
  if (!window.ethereum) {
    toast.error('Please install MetaMask to make blockchain transactions!', TOAST_CONFIG);
    return false;
  }
  return true;
};