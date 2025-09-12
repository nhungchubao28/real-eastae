import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Tab, Tabs } from 'react-bootstrap';
import { ArrowLeft } from 'lucide-react';
import BuyPropertyModal from '../components/BuyPropertyModal';
import PropertyImageCarousel from '../components/PropertyImageCarousel';
import InvestmentProgressBar from '../components/InvestmentProgressBar';
import PriceRefreshButton from '../components/PriceRefreshButton';
import PropertyLocation from '../components/PropertyLocation';
import { mockProperties } from '../data/propertyData';
import { handleBlockchainTransaction } from '../utils/blockchainUtils';
import { useEthToUsd, formatCurrency, formatEth } from '../hooks/useEthConversion';
import { formatInvestmentStatus, getProgressBarColor } from '../utils/investmentUtils';
import '../style.css';
import './PropertyModal.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [activeTab, setActiveTab] = useState('details');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Buy Modal State
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Blockchain Transaction State
  const [txStatus, setTxStatus] = useState(''); // 'pending', 'success', 'failed'

  // Real-time ETH to USD conversion hook
  const { ethPrice, loading, error, refreshPrice: refreshEthPrice, lastUpdated } = useEthToUsd(1); // Get current ETH price
  
  // Calculate investment status
  const investmentStatus = property ? formatInvestmentStatus(property, ethPrice) : null;
  
  // Individual conversions for other fields
  const rentConversion = useEthToUsd(property?.anticipatedRentETH || 0);
  const minInvestmentConversion = useEthToUsd(property?.smartContract?.minInvestment || 0);

  useEffect(() => {
    const foundProperty = mockProperties.find(p => p.id === parseInt(id));
    setProperty(foundProperty);
    
    // Update document title with property name
    if (foundProperty) {
      document.title = `${foundProperty.name} - ${foundProperty.location} | Real Estate Investment`;
    } else {
      document.title = 'Property Not Found | Real Estate Investment';
    }
    
    // Cleanup: restore original title when component unmounts
    return () => {
      document.title = 'Real Estate Investment Platform | Tokenized Property Marketplace';
    };
  }, [id]);

  if (!property) {
    return (
      <div style={{ backgroundColor: '#0a0b0f', minHeight: '100vh', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div>Property not found</div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  // Blockchain Transaction Function
  const handleBlockchainPurchase = async (purchaseData) => {
    return await handleBlockchainTransaction(purchaseData, setIsProcessing, setTxStatus);
  };

  return (
    <div style={{ backgroundColor: '#0a0b0f', minHeight: '100vh', color: 'white' }}>
      {/* CSS Animations */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes shimmer {
            0% { left: -100%; }
            100% { left: 100%; }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          
          .pulse-animation {
            animation: pulse 2s infinite;
          }
        `}
      </style>
      
      <Container className="py-4">
        {/* Back Button */}
        <Button 
          variant="link" 
          className="text-white mb-4 d-flex align-items-center p-0"
          onClick={() => navigate(-1)}
          style={{ textDecoration: 'none' }}
        >
          <ArrowLeft size={20} className="me-2" />
          BACK
        </Button>

        {/* Property Title and Basic Info Above Image */}
        <Row className="mb-4">
          <Col xs={12}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <h1 className="mb-3" style={{ fontSize: '36px', fontWeight: 'bold', color: 'white' }}>
                  {property.name}
                </h1>
                
                {/* Property Stats */}
                <div className="d-flex gap-4 mb-4">
                  <div className="d-flex align-items-center" style={{ color: '#c3c5ce' }}>
                    <span className="me-2">🛏️</span>
                    <span>{property.bedrooms}</span>
                  </div>
                  <div className="d-flex align-items-center" style={{ color: '#c3c5ce' }}>
                    <span className="me-2">🛁</span>
                    <span>{property.bathrooms}</span>
                  </div>
                  <div className="d-flex align-items-center" style={{ color: '#c3c5ce' }}>
                    <span className="me-2">📐</span>
                    <span>{property.sqft} Sqft</span>
                  </div>
                  <div className="d-flex align-items-center" style={{ color: '#c3c5ce' }}>
                    <span className="me-2">📅</span>
                    <span>{property.yearBuilt}</span>
                  </div>
                </div>
              </div>
              
              {/* View Smart Contract Icon */}
              <div 
                className="d-flex align-items-center"
                style={{ cursor: 'pointer' }}
              >
                <span style={{ fontSize: '16px', color: '#c3c5ce', fontWeight: '500' }}>
                  View Smart Contract on 
                </span>
                
                {/* Payment/Blockchain Logos */}
                <div className="d-flex align-items-center ms-3">
                  <a 
                    href="https://sepolia.basescan.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <img 
                      src={require("../images/payment/base.jpeg")}
                      alt="Base"
                      style={{ 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '50%',
                        marginRight: '8px',
                        border: '1px solid #2c2f36',
                        cursor: 'pointer',
                        transition: 'opacity 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.opacity = '0.8';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.opacity = '1';
                      }}
                    />
                  </a>
                  <a 
                    href="https://sepolia.etherscan.io/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <img 
                      src={require("../images/payment/ethereum-eth-logo.png")}
                      alt="Ethereum"
                      style={{ 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '50%',
                        border: '1px solid #2c2f36',
                        cursor: 'pointer',
                        transition: 'opacity 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.opacity = '0.8';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.opacity = '1';
                      }}
                    />
                  </a>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        <Row>
          {/* Images Section - Full Width */}
          <Col xs={12}>
            <PropertyImageCarousel
              images={property.images}
              currentIndex={currentImageIndex}
              onNext={nextImage}
              onPrev={prevImage}
              onThumbnailClick={goToImage}
              propertyName={property.name}
            />
          </Col>
        </Row>

        {/* Investment Info */}
        <Row className="mt-4">
          <Col xs={12}>
            <div 
              className="p-4" 
              style={{ 
                backgroundColor: '#1a1d29', 
                borderRadius: '12px',
                border: '1px solid #2c2f36',
                marginBottom: '20px'
              }}
            >
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div style={{ flex: 1, marginRight: '32px' }}>
                  <h3 style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', marginBottom: '12px' }}>
                    Total Investment: {loading ? 'Loading...' : (investmentStatus ? formatCurrency(investmentStatus.totalInvested) : 'N/A')}
                    {error && <small style={{ color: '#ffc107' }}> (Est.)</small>}
                  </h3>
                  <div style={{ fontSize: '20px', color: '#8a939b', marginBottom: '8px' }}>
                    Current Bid ETH: {investmentStatus ? formatEth(investmentStatus.currentBidETH) : 'N/A'}
                  </div>
                  <div style={{ fontSize: '20px', color: '#8a939b', marginBottom: '8px' }}>
                    Token Price: {loading ? 'Loading...' : (investmentStatus ? formatCurrency(investmentStatus.totalInvested / property.smartContract.totalTokens) : 'N/A')}
                  </div>
                  <div style={{ fontSize: '20px', color: '#8a939b', marginBottom: '12px' }}>
                    Total Tokens: {property.smartContract.totalTokens.toLocaleString()}
                  </div>
                </div>
                <Button
                  variant="primary"
                  onClick={() => setShowBuyModal(true)}
                  style={{
                    backgroundColor: '#4f46e5',
                    borderColor: '#4f46e5',
                    padding: '12px 32px',
                    fontSize: '16px',
                    fontWeight: '600',
                    borderRadius: '25px',
                    border: 'none',
                    transition: 'all 0.2s ease',
                    flexShrink: 0
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#3730a3';
                    e.target.style.borderColor = '#3730a3';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#4f46e5';
                    e.target.style.borderColor = '#4f46e5';
                  }}
                >
                  Buy property
                </Button>
              </div>
              
              {/* Investment Progress - Full Width */}
              <div style={{ width: '100%' }}>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ fontSize: '14px', color: '#8a939b' }}>Investment Progress (Target: {formatCurrency(200000)})</span>
                  <div className="d-flex align-items-center">
                    <span style={{ fontSize: '14px', color: 'white', marginRight: '16px' }}>
                      {investmentStatus ? `${investmentStatus.progress.toFixed(1)}% Funded` : '0% Funded'}
                    </span>
                    <span style={{ fontSize: '14px', color: 'white' }}>
                      {property.investors} Investors
                    </span>
                  </div>
                </div>
                <div 
                  style={{ 
                    width: '100%', 
                    height: '12px', 
                    backgroundColor: '#2c2f36', 
                    borderRadius: '6px',
                    overflow: 'hidden'
                  }}
                >
                  <div 
                    style={{ 
                      width: `${investmentStatus ? investmentStatus.progress : 0}%`, 
                      height: '100%', 
                      backgroundColor: investmentStatus ? getProgressBarColor(investmentStatus.progress) : '#4f46e5',
                      borderRadius: '6px',
                      transition: 'width 0.3s ease'
                    }}
                  />
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Tabs */}
        <Row>
          <Col xs={12}>
            <Tabs
              activeKey={activeTab}
              onSelect={(k) => setActiveTab(k)}
              className="custom-tabs"
              style={{ borderBottom: '1px solid #2c2f36' }}
            >
              <Tab 
                eventKey="details" 
                title="DETAILS"
                tabClassName="text-white"
              >
                <div className="py-4">
                  {/* Price Refresh Button */}
                  <div className="d-flex justify-content-end mb-3">
                    <PriceRefreshButton 
                      onRefresh={() => {
                        refreshEthPrice();
                        rentConversion.refreshPrice();
                        minInvestmentConversion.refreshPrice();
                      }}
                      loading={loading || rentConversion.loading || minInvestmentConversion.loading}
                      lastUpdated={lastUpdated}
                    />
                  </div>
                  
                  <Row>
                    <Col md={4}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Total Investment
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {loading ? 'Loading...' : (investmentStatus ? formatCurrency(investmentStatus.totalInvested) : 'N/A')}
                          {error && <small style={{ color: '#ffc107' }}> (Est.)</small>}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          {investmentStatus ? formatEth(investmentStatus.currentBidETH) : 'N/A'} (Current Bid)
                        </p>
                        {investmentStatus && (
                          <div className="mt-2">
                            <InvestmentProgressBar 
                              progress={investmentStatus.progress}
                              totalInvested={investmentStatus.totalInvested}
                              targetAmount={investmentStatus.targetAmount}
                              size="small"
                            />
                          </div>
                        )}
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Anticipated Rent / Mo
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {rentConversion.loading ? 'Loading...' : formatCurrency(rentConversion.usdAmount)}
                          {rentConversion.error && <small style={{ color: '#ffc107' }}> (Est.)</small>}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          {formatEth(property.anticipatedRentETH)}
                        </p>
                        {rentConversion.lastUpdated && (
                          <small style={{ fontSize: '10px', color: '#666' }}>
                            Updated: {rentConversion.lastUpdated.toLocaleTimeString()}
                          </small>
                        )}
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Property Leverage
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.propertyLeverage}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Refinance Candidate
                        </p>
                      </div>
                    </Col>
                  </Row>

                  {/* Property Details */}
                  <div className="mt-4">
                    <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '12px' }}>
                      Property Details
                    </h6>
                    <Row>
                      <Col md={3}>
                        <div className="mb-3">
                          <small style={{ color: '#8a939b', fontSize: '12px' }}>Property ID</small>
                          <div style={{ color: 'white', fontSize: '14px' }}>
                            {property.propertyDetails.propertyId}
                          </div>
                        </div>
                      </Col>
                      <Col md={3}>
                        <div className="mb-3">
                          <small style={{ color: '#8a939b', fontSize: '12px' }}>Lot Size</small>
                          <div style={{ color: 'white', fontSize: '14px' }}>
                            {property.propertyDetails.lotSize}
                          </div>
                        </div>
                      </Col>
                      <Col md={3}>
                        <div className="mb-3">
                          <small style={{ color: '#8a939b', fontSize: '12px' }}>Property Tax</small>
                          <div style={{ color: 'white', fontSize: '14px' }}>
                            ${property.propertyDetails.propertyTax.toLocaleString()}/year
                          </div>
                        </div>
                      </Col>
                      <Col md={3}>
                        <div className="mb-3">
                          <small style={{ color: '#8a939b', fontSize: '12px' }}>Insurance</small>
                          <div style={{ color: 'white', fontSize: '14px' }}>
                            ${property.propertyDetails.insurance.toLocaleString()}/year
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                  
                  <div className="mt-4">
                    <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '12px' }}>
                      Description
                    </h6>
                    <p style={{ lineHeight: '1.6', color: '#c3c5ce' }}>
                      {property.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '12px' }}>
                      Features
                    </h6>
                    <div className="d-flex flex-wrap gap-2">
                      {property.features.map((feature, index) => (
                        <span 
                          key={index}
                          className="badge"
                          style={{ 
                            backgroundColor: '#2c2f36', 
                            color: '#c3c5ce',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '12px'
                          }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tab>

              <Tab 
                eventKey="financials" 
                title="FINANCIALS"
                tabClassName="text-white"
              >
                <div className="py-4">
                  <Row>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Current Bid Investment Status
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {loading ? 'Loading...' : (investmentStatus ? formatCurrency(investmentStatus.totalInvested) : 'N/A')}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          {investmentStatus ? formatEth(investmentStatus.currentBidETH) : 'N/A'} (Current Bid)
                        </p>
                        {investmentStatus && (
                          <div className="mt-3">
                            <InvestmentProgressBar 
                              progress={investmentStatus.progress}
                              totalInvested={investmentStatus.totalInvested}
                              targetAmount={investmentStatus.targetAmount}
                              size="normal"
                            />
                            <div className="mt-2">
                              <small style={{ color: '#8a939b', fontSize: '12px' }}>
                                Remaining to target: {formatCurrency(investmentStatus.remainingToTarget)}
                              </small>
                              <br />
                              <small style={{ color: '#8a939b', fontSize: '12px' }}>
                                ({formatEth(investmentStatus.remainingToTargetETH)} ETH needed)
                              </small>
                            </div>
                          </div>
                        )}
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Monthly Rent
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          ${property.financials.anticipatedRent.toLocaleString()}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          {property.financials.anticipatedRentETH} ETH
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Cap Rate
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.financials.capRate}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#10b981', margin: 0 }}>
                          Above Market Average
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Annual Return
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.financials.annualReturn}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#10b981', margin: 0 }}>
                          Projected IRR
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Net Operating Income
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          ${property.financials.netOperatingIncome.toLocaleString()}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Annual NOI
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Operating Expenses
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          ${property.financials.operatingExpenses.toLocaleString()}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Annual OpEx
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Hold Period
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.financials.holdPeriod}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Expected Duration
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Gross Rent Multiplier
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.financials.grossRentMultiplier}x
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Market Comparison
                        </p>
                      </div>
                    </Col>
                  </Row>

                  {/* Token Investment Information */}
                  <div className="mt-4">
                    <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '12px' }}>
                      Token Investment Details
                    </h6>
                    <div 
                      className="p-3" 
                      style={{ 
                        backgroundColor: '#1a1d29', 
                        borderRadius: '8px',
                        border: '1px solid #2c2f36'
                      }}
                    >
                      <Row>
                        <Col md={3}>
                          <div className="mb-3">
                            <small style={{ color: '#8a939b', fontSize: '12px' }}>Total Tokens</small>
                            <div style={{ color: 'white', fontSize: '16px', fontWeight: '600' }}>
                              {property.smartContract.totalTokens.toLocaleString()}
                            </div>
                          </div>
                        </Col>
                        <Col md={3}>
                          <div className="mb-3">
                            <small style={{ color: '#8a939b', fontSize: '12px' }}>Available Tokens</small>
                            <div style={{ color: 'white', fontSize: '16px', fontWeight: '600' }}>
                              {property.smartContract.availableTokens.toLocaleString()}
                            </div>
                          </div>
                        </Col>
                        <Col md={3}>
                          <div className="mb-3">
                            <small style={{ color: '#8a939b', fontSize: '12px' }}>Min Investment</small>
                            <div style={{ color: 'white', fontSize: '16px', fontWeight: '600' }}>
                              {formatEth(property.smartContract.minInvestment)}
                            </div>
                            <div style={{ color: '#8a939b', fontSize: '12px' }}>
                              {minInvestmentConversion.loading ? 'Loading...' : formatCurrency(minInvestmentConversion.usdAmount)}
                              {minInvestmentConversion.error && <small style={{ color: '#ffc107' }}> (Est.)</small>}
                            </div>
                          </div>
                        </Col>
                        <Col md={3}>
                          <div className="mb-3">
                            <small style={{ color: '#8a939b', fontSize: '12px' }}>Token Price (Current Bid)</small>
                            <div style={{ color: 'white', fontSize: '16px', fontWeight: '600' }}>
                              {loading ? 'Loading...' : (investmentStatus ? formatCurrency(investmentStatus.totalInvested / property.smartContract.availableTokens) : 'N/A')}
                            </div>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </div>
                </div>
              </Tab>

              <Tab 
                eventKey="performance" 
                title="PERFORMANCE"
                tabClassName="text-white"
              >
                <div className="py-4">
                  <Row>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Occupancy Rate
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.performance.occupancyRate}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#10b981', margin: 0 }}>
                          Above Market Average
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Annual Rent Growth
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.performance.rentGrowth}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#10b981', margin: 0 }}>
                          Historical Average
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Property Appreciation
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.performance.propertyAppreciation}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#10b981', margin: 0 }}>
                          Annual Appreciation
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Total Return
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.performance.totalReturn}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#10b981', margin: 0 }}>
                          IRR + Appreciation
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Distribution Yield
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.performance.distributionYield}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Monthly Distributions
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Appreciation Return
                        </h6>
                        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                          {property.performance.appreciation}%
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Capital Gains
                        </p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Tab>

              <Tab 
                eventKey="location" 
                title="LOCATION"
                tabClassName="text-white"
              >
                <div className="py-4">
                  <Row>
                    <Col xs={12}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '16px' }}>
                          Property Location
                        </h6>
                        <div className="mb-3">
                          <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: 'white' }}>
                            {property.location}
                          </p>
                          <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                            {property.propertyType} • {property.bedrooms} bed • {property.bathrooms} bath • {property.sqft.toLocaleString()} sqft
                          </p>
                        </div>
                        <PropertyLocation property={property} />
                      </div>
                    </Col>
                  </Row>
                  
                  <Row className="mt-4">
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Neighborhood Info
                        </h6>
                        <p style={{ fontSize: '16px', fontWeight: '500', margin: 0, color: 'white' }}>
                          {property.location}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          Prime location with easy access to amenities
                        </p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-4">
                        <h6 style={{ color: '#8a939b', fontSize: '14px', marginBottom: '8px' }}>
                          Property Details
                        </h6>
                        <p style={{ fontSize: '16px', fontWeight: '500', margin: 0, color: 'white' }}>
                          Built in {property.yearBuilt}
                        </p>
                        <p style={{ fontSize: '14px', color: '#8a939b', margin: 0 }}>
                          {property.sqft.toLocaleString()} sqft • {property.propertyDetails?.lotSize || 'N/A'} lot
                        </p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Tab>
            </Tabs>
          </Col>
        </Row>
      </Container>

      {/* Buy Property Modal */}
      <BuyPropertyModal
        show={showBuyModal}
        onHide={() => setShowBuyModal(false)}
        property={property}
        currentImageIndex={currentImageIndex}
        setCurrentImageIndex={setCurrentImageIndex}
        handleBlockchainPurchase={handleBlockchainPurchase}
        isProcessing={isProcessing}
        txStatus={txStatus}
      />
    </div>
  );
};

export default PropertyDetail;