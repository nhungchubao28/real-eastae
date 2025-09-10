import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { useWallet } from '../../contexts/WalletContext';

const WalletInfo = () => {
  const { address, isConnected, balance, formatAddress, formatBalance } = useWallet();

  if (!isConnected) {
    return (
      <Card className="mb-3">
        <Card.Body className="text-center">
          <h6>Wallet Not Connected</h6>
          <p className="text-muted mb-0">Please connect your wallet to continue</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="mb-3">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="mb-0">Wallet Information</h6>
          <Badge bg="success">Connected</Badge>
        </div>
        <div className="mb-2">
          <small className="text-muted">Address:</small>
          <div className="font-monospace">{formatAddress(address)}</div>
        </div>
        {balance && (
          <div>
            <small className="text-muted">Balance:</small>
            <div>{formatBalance(balance)} {balance.symbol}</div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default WalletInfo;
