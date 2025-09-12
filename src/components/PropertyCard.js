import React from 'react';
import { Card } from 'react-bootstrap';
import CountDown from './functions/CountDown';
import InvestmentProgressBar from './InvestmentProgressBar';
import { useEthToUsd, formatCurrency, formatEth } from '../hooks/useEthConversion';
import { formatInvestmentStatus } from '../utils/investmentUtils';

const PropertyCard = ({ 
  property, 
  onLike, 
  countdownHours = 9, 
  countdownMinutes = 45, 
  countdownSeconds = 8 
}) => {
  // Use the custom hook for ETH to USD conversion
  const { ethPrice, loading, error, lastUpdated } = useEthToUsd(1); // Get ETH price for conversions

  // Calculate investment status using current ETH price
  const investmentStatus = formatInvestmentStatus(property, ethPrice);

  // Calculate additional crypto prices if needed
  const calculateCryptoPrices = (usdAmount) => {
    return {
      usdt: usdAmount / 1, // USDT is pegged to USD
      usdc: usdAmount / 1  // USDC is pegged to USD
    };
  };

  const cryptoPrices = calculateCryptoPrices(investmentStatus.totalInvested);

  return (
    <Card className="bg-black-100 rounded">
      <Card.Body className="p-2">
        <div className="rounded overflow-hidden position-relative">
          <Card.Img
            variant="top"
            alt="img"
            src={property.image}
          />
          <i className="fa-regular fa-heart like" onClick={onLike}></i>
        </div>
        <h5 className="mt-2 text-white fw-normal">
          {property.name}
        </h5>
        <p className="gray-90">{property.agency}</p>
        <div className="d-flex">
          <div className="me-3">
            <CountDown h={countdownHours} m={countdownMinutes} s={countdownSeconds} />
            <span className="gray-90">Remaining Time</span>
          </div>
          <div className="flex-grow-1">
            <h6 className="text-white mb-1">
              Total Investment
            </h6>
            <div className="mb-2">
              <span className="text-white" style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                {loading ? 'Loading...' : formatCurrency(investmentStatus.totalInvested)}
                {error && <small className="text-warning"> (Est.)</small>}
              </span>
              <div style={{ fontSize: '0.7rem', color: '#8a939b' }}>
                {formatEth(investmentStatus.currentBidETH)} (Current Bid)
              </div>
            </div>
            
            {/* Investment Progress Bar */}
            <InvestmentProgressBar 
              progress={investmentStatus.progress}
              totalInvested={investmentStatus.totalInvested}
              targetAmount={investmentStatus.targetAmount}
              size="small"
              showLabel={false}
              className="mb-2"
            />
            
            <div style={{ fontSize: '0.7rem', color: '#666' }}>
              {formatCurrency(cryptoPrices.usdt, 'USDT')} | {formatCurrency(cryptoPrices.usdc, 'USDC')}
            </div>
            {lastUpdated && (
              <div style={{ fontSize: '0.6rem', color: '#555' }}>
                Updated: {lastUpdated.toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default PropertyCard;
