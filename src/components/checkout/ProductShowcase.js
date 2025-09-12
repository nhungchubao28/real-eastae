import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import CoinGeckoService from '../../services/coinGeckoService';
import CountDown from '../functions/CountDown';
import { mockProperties } from '../../data/propertyData';

// Import cryptocurrency logos
import ethLogo from '../../images/payment/ethereum-eth-logo.png';
import usdtLogo from '../../images/payment/tether-usdt-logo.png';
import usdcLogo from '../../images/payment/usd-coin-usdc-logo.png';

const ProductShowcase = () => {
  const navigate = useNavigate();
  const [showFilterSidebar, setShowFilterSidebar] = useState(false);
  const [cryptoPrices, setCryptoPrices] = useState({
    ETH: 2500,
    USDT: 1,
    USDC: 1
  });

  // Active filter function - OpenSea Style
  const active = (e) => {
    let act = document.querySelectorAll(".filter-btn.active");
    if (act.length > 0) {
      act.forEach(btn => {
        btn.classList.remove("active");
        btn.style.backgroundColor = 'transparent';
        btn.style.color = '#8a939b';
        btn.style.borderColor = '#2c2f36';
      });
    }
    e.target.classList.add("active");
    e.target.style.backgroundColor = '#1a1d29';
    e.target.style.color = 'white';
    e.target.style.borderColor = '#2c2f36';
  };

  // Fetch real-time prices from CoinGecko
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const prices = await CoinGeckoService.getCurrentPrices();
        setCryptoPrices({
          ETH: prices.ETH?.price || 2500,
          USDT: prices.USDT?.price || 1,
          USDC: prices.USDC?.price || 1
        });
      } catch (error) {
        console.error('Failed to fetch cryptocurrency prices:', error);
      }
    };

    fetchPrices();
    // Update prices every minute
    const priceInterval = setInterval(fetchPrices, 60000);
    return () => clearInterval(priceInterval);
  }, []);

  // Helper function to calculate USD price from ETH amount
  const calculateUSDPrice = (ethAmount) => {
    return ethAmount * cryptoPrices.ETH;
  };

  // Helper function to get property with calculated USD price
  const getPropertyWithPrice = (property) => {
    return {
      ...property,
      price: calculateUSDPrice(property.purchasePriceETH),
      ethAmount: property.purchasePriceETH,
      area: `${property.sqft} sq ft`,
      image: property.images[0] // Use first image from the images array
    };
  };

  // Use properties from centralized data with transformation for compatibility
  const properties = mockProperties.map(property => getPropertyWithPrice(property));

  const viewPropertyDetail = (property) => {
    navigate(`/property/${property.id}`);
  };

  return (
    <div style={{ backgroundColor: '#121420', minHeight: '100vh', padding: '40px 0' }}>
      <Container fluid style={{ maxWidth: '1400px' }}>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div className="d-flex align-items-center gap-3">
            {[
              { value: 'all', label: 'All', active: true },
              { value: 'cottages', label: 'Cottages' },
              { value: 'chalets', label: 'Chalets' },
              { value: 'manors', label: 'Manors' },
              { value: 'penthouse', label: 'Penthouse' },
              { value: 'farmhouse', label: 'Farmhouse' },
              { value: 'duplex', label: 'Duplex' },
            ].map((filter) => (
              <Button
              key={filter.value}
              className="ms-0 border-0 active"
              onClick={active}
              style={{
                borderRadius: '9999px',
                backgroundColor: filter.active ? '#1a1d29' : 'transparent',
                color: filter.active ? 'white' : '#8ebce5ff',
                border: '1px solid #2c2f36',
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'all 0.2s ease'
              }}
              >
              {filter.label}
              </Button>
            ))}
            </div>

            
            {/* Filter Icon - Right Side */}
          <div className="d-flex align-items-center">
            <Button
              variant="outline-secondary"
              onClick={() => setShowFilterSidebar(true)}
              style={{
                backgroundColor: '#1a1d29',
                color: '#8a939b',
                border: '1px solid #2c2f36',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <i className="fa-solid fa-filter"></i>
              Filters
            </Button>
          </div>
        </div>

        {/* Properties Grid - 3 Properties per Row */}
        <Row className="g-4">
          {properties.slice(0, 10).map((property) => (
            <Col lg={4} md={6} sm={12} key={property.id}>
              {/* Rectangular Card with Optimized Size */}
              <div 
                style={{
                  backgroundColor: '#1a1d29',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid #2c2f36',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  height: '100%',
                  position: 'relative',
                  maxHeight: '460px',
                  display: 'flex',
                  flexDirection: 'column'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.25)';
                  e.currentTarget.style.borderColor = '#2081e2';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#2c2f36';
                }}
              >
                {/* Image Container */}
                <div className="position-relative" style={{ height: '300px', flexShrink: 0 }}>
                  <img 
                    src={property.image} 
                    alt={property.name}
                    style={{ 
                      width: '100%',
                      height: '100%', 
                      objectFit: 'cover',
                      aspectRatio: '1/1',
                      borderRadius: '8px'
                    }}
                  />
                  
                  {/* Hover Overlay with Property Name and Location */}
                  <div 
                    className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.7)',
                      borderRadius: '8px',
                      opacity: '0',
                      transition: 'opacity 0.3s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0';
                    }}
                  >
                    <h5 style={{
                      color: '#ffffff',
                      fontSize: '18px',
                      fontWeight: '700',
                      textAlign: 'center',
                      marginBottom: '8px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                    }}>
                      {property.name}
                    </h5>
                    <p style={{
                      color: '#e0e0e0',
                      fontSize: '14px',
                      textAlign: 'center',
                      margin: '0',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                    }}>
                      {property.location}
                    </p>
                  </div>
                  
                  {/* Favorite Heart - Top Right */}
                  <div 
                    className="position-absolute"
                    style={{
                      top: '12px',
                      right: '12px',
                      width: '32px',
                      height: '32px',
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'rgba(32, 129, 226, 0.8)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
                    }}
                  >
                    <i className="fa-regular fa-heart" style={{ color: 'white', fontSize: '14px' }}></i>
                  </div>

                  {/* Countdown Timer - Bottom Left Overlay */}
                  <div 
                    className="position-absolute"
                    style={{
                      bottom: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(0, 0, 0, 0.4)',
                      borderRadius: '8px',
                      padding: '6px 10px',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <CountDown 
                      h={Math.floor(Math.random() * 24)} 
                      m={Math.floor(Math.random() * 60)} 
                      s={Math.floor(Math.random() * 60)} 
                    />
                  </div>
                </div>

                {/* Card Content */}
                <div style={{ 
                  padding: '12px', 
                  flex: '1', 
                  display: 'flex', 
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}>
                  {/* Top Content Section */}
                  <div>
                    {/* Property Name - Optimized */}
                    <h5 className="mt-0 text-white fw-bold" style={{
                      marginBottom: '6px',
                      lineHeight: '1.2',
                      fontSize: '15px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      display: 'none'
                    }}>
                      {property.name}
                    </h5>

                    {/* Location/Agency Name */}
                    <p className="gray-90" style={{
                      marginBottom: '8px',
                      fontSize: '11px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      display: 'none'
                    }}>
                      {property.location}
                    </p>

                    {/* Price Section */}
                    <div style={{ marginBottom: '8px' }}>
                      {/* Current Price */}
                      <div style={{ marginBottom: '4px' }}>
                        <span style={{
                          color: '#8a939b',
                          fontSize: '10px',
                          fontWeight: '400'
                        }}>
                          Current bid
                        </span>
                      </div>
                      
                      {/* ETH Price and View Details Button */}
                      <div className="d-flex align-items-center justify-content-between" style={{ marginBottom: '3px' }}>
                        <div className="d-flex align-items-center">
                          <img 
                            src={ethLogo} 
                            alt="ETH"
                            style={{ width: '14px', height: '14px', marginRight: '6px' }}
                          />
                          <span style={{
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '700'
                          }}>
                          {property.purchasePriceETH.toFixed(2)} ETH
                          </span>
                        </div>
                        
                        {/* View Details Button - Optimized */}
                        <Button 
                          variant="outline-light" 
                          onClick={() => viewPropertyDetail(property)}
                          style={{
                            backgroundColor: '#2081e2',
                            border: '1px solid #2081e2',
                            color: 'white',
                            borderRadius: '4px',
                            padding: '6px 10px',
                            fontWeight: '600',
                            fontSize: '10px',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#1868b7';
                            e.target.style.borderColor = '#1868b7';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#2081e2';
                            e.target.style.borderColor = '#2081e2';
                          }}
                        >
                          <i className="fa-regular fa-eye" style={{ fontSize: '9px' }}></i>
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                    
                    {/* Property Details Section - Optimized */}
                    <div style={{
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '6px',
                      padding: '6px',
                      marginTop: '6px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: 'rgba(44, 47, 54, 0.3)'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        flex: '1',
                        justifyContent: 'center'
                      }}>
                        <i className="fa-solid fa-bed" style={{ color: '#8a939b', fontSize: '10px' }}></i>
                        <span style={{
                          color: '#8a939b',
                          fontSize: '10px',
                          fontWeight: '500'
                        }}>
                          {property.bedrooms} Bed
                        </span>
                      </div>
                      
                      <div style={{
                        width: '1px',
                        height: '15px',
                        backgroundColor: 'rgba(255, 255, 255, 0.3)'
                      }}></div>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        flex: '1',
                        justifyContent: 'center'
                      }}>
                        <i className="fa-solid fa-bath" style={{ color: '#8a939b', fontSize: '10px' }}></i>
                        <span style={{
                          color: '#8a939b',
                          fontSize: '10px',
                          fontWeight: '500'
                        }}>
                          {property.bathrooms} Bath
                        </span>
                      </div>
                      
                      <div style={{
                        width: '1px',
                        height: '15px',
                        backgroundColor: 'rgba(255, 255, 255, 0.3)'
                      }}></div>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        flex: '1',
                        justifyContent: 'center'
                      }}>
                        <i className="fa-solid fa-expand" style={{ color: '#8a939b', fontSize: '10px' }}></i>
                        <span style={{
                          color: '#8a939b',
                          fontSize: '10px',
                          fontWeight: '500'
                        }}>
                          {property.area}
                        </span>
                      </div>
                    </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Crypto Payment Info - OpenSea Style */}
        <div className="mt-5">
          <div style={{
            backgroundColor: '#1a1d29',
            border: '1px solid #2c2f36',
            borderRadius: '12px',
            padding: '24px',
          }}>
            <Row className="align-items-center">
              <Col md={8}>
                <h5 style={{color: 'white', fontSize: '20px', fontWeight: '700', marginBottom: '8px'}}>
                  Pay with Cryptocurrency
                </h5>
                <p className="mb-0" style={{color: '#ffffff', fontSize: '16px', lineHeight: '1.5'}}>
                  We accept Ethereum, USDT, and USDC. Secure transactions on the blockchain 
                  with transparent pricing and lower fees.
                </p>
              </Col>
              <Col md={4} className="text-md-end">
                <div className="crypto-icons d-flex justify-content-end align-items-center gap-3">
                  <div className="d-flex align-items-center">
                    <img 
                      src={ethLogo} 
                      alt="Ethereum"
                      style={{ width: '32px', height: '32px', marginRight: '8px' }}
                    />
                    <span style={{ color: '#ffffff', fontSize: '14px', fontWeight: '600' }}>ETH</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <img 
                      src={usdtLogo} 
                      alt="Tether USDT"
                      style={{ width: '32px', height: '32px', marginRight: '8px' }}
                    />
                    <span style={{ color: '#ffffff', fontSize: '14px', fontWeight: '600' }}>USDT</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <img 
                      src={usdcLogo} 
                      alt="USD Coin"
                      style={{ width: '32px', height: '32px', marginRight: '8px' }}
                    />
                    <span style={{ color: '#ffffff', fontSize: '14px', fontWeight: '600' }}>USDC</span>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </div>
        
        {/* Filter Sidebar */}
        {showFilterSidebar && (
          <>
            {/* Backdrop */}
            <div 
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                zIndex: 1000,
                backdropFilter: 'blur(4px)'
              }}
              onClick={() => setShowFilterSidebar(false)}
            />
            
            {/* Sidebar */}
            <div 
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '420px',
                height: '100vh',
                backgroundColor: '#0f1419',
                borderLeft: '1px solid #2c2f36',
                zIndex: 1001,
                overflowY: 'auto',
                boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)'
              }}
            >
              {/* Header */}
              <div 
                style={{
                  padding: '24px 24px 20px 24px',
                  borderBottom: '1px solid #2c2f36',
                  backgroundColor: '#1a1d29'
                }}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <h4 style={{ 
                    color: 'white', 
                    margin: 0, 
                    fontWeight: '600',
                    fontSize: '20px'
                  }}>
                    Filters
                  </h4>
                  <Button
                    variant="link"
                    onClick={() => setShowFilterSidebar(false)}
                    style={{ 
                      color: '#8a939b', 
                      fontSize: '20px', 
                      padding: '8px',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#2c2f36';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#8a939b';
                    }}
                  >
                    ✕
                  </Button>
                </div>
              </div>
              
              {/* Content */}
              <div style={{ padding: '24px' }}>
                {/* Type */}
                <div className="mb-4">
                  <h6 style={{ 
                    color: 'white', 
                    margin: '0 0 16px 0', 
                    fontSize: '15px',
                    fontWeight: '600'
                  }}>
                    Type
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {[
                      { value: 'all', label: 'All', active: true },
                      { value: 'cottages', label: 'Cottages' },
                      { value: 'chalets', label: 'Chalets' },
                      { value: 'manors', label: 'Manors' },
                      { value: 'penthouses', label: 'Penthouses' }
                    ].map((type) => (
                      <Button
                        key={type.value}
                        variant="outline-secondary"
                        size="sm"
                        style={{
                          backgroundColor: type.active ? '#2081e2' : '#1a1d29',
                          color: type.active ? 'white' : '#8a939b',
                          border: `1px solid ${type.active ? '#2081e2' : '#2c2f36'}`,
                          borderRadius: '20px',
                          padding: '8px 16px',
                          fontSize: '13px',
                          fontWeight: '500',
                          transition: 'all 0.2s ease',
                          whiteSpace: 'nowrap'
                        }}
                        onMouseEnter={(e) => {
                          if (!type.active) {
                            e.target.style.backgroundColor = '#2c2f36';
                            e.target.style.borderColor = '#3c3f46';
                            e.target.style.color = 'white';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!type.active) {
                            e.target.style.backgroundColor = '#1a1d29';
                            e.target.style.borderColor = '#2c2f36';
                            e.target.style.color = '#8a939b';
                          }
                        }}
                      >
                        {type.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ 
                  height: '1px',
                  backgroundColor: '#2c2f36',
                  margin: '20px 0'
                }} />
                
                {/* Ownership */}
                <div className="mb-4">
                  <h6 style={{ 
                    color: 'white', 
                    margin: '0 0 16px 0', 
                    fontSize: '15px',
                    fontWeight: '600'
                  }}>
                    Ownership
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {[
                      { value: 'all', label: 'All', active: true },
                      { value: 'owned', label: 'Owned' },
                      { value: 'not-owned', label: 'Not Owned' }
                    ].map((ownership) => (
                      <Button
                        key={ownership.value}
                        variant="outline-secondary"
                        size="sm"
                        style={{
                          backgroundColor: ownership.active ? '#2081e2' : '#1a1d29',
                          color: ownership.active ? 'white' : '#8a939b',
                          border: `1px solid ${ownership.active ? '#2081e2' : '#2c2f36'}`,
                          borderRadius: '20px',
                          padding: '8px 16px',
                          fontSize: '13px',
                          fontWeight: '500',
                          transition: 'all 0.2s ease',
                          whiteSpace: 'nowrap'
                        }}
                        onMouseEnter={(e) => {
                          if (!ownership.active) {
                            e.target.style.backgroundColor = '#2c2f36';
                            e.target.style.borderColor = '#3c3f46';
                            e.target.style.color = 'white';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!ownership.active) {
                            e.target.style.backgroundColor = '#1a1d29';
                            e.target.style.borderColor = '#2c2f36';
                            e.target.style.color = '#8a939b';
                          }
                        }}
                      >
                        {ownership.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ 
                  height: '1px',
                  backgroundColor: '#2c2f36',
                  margin: '20px 0'
                }} />
                
                {/* Availability */}
                <div className="mb-4">
                  <h6 style={{ 
                    color: 'white', 
                    margin: '0 0 16px 0', 
                    fontSize: '15px',
                    fontWeight: '600'
                  }}>
                    Availability
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {[
                      { value: 'all', label: 'All', active: true },
                      { value: 'for-sale', label: 'For Sale' },
                      { value: 'fully-funded', label: 'Fully Funded' },
                      { value: 'coming-soon', label: 'Coming Soon' }
                    ].map((availability) => (
                      <Button
                        key={availability.value}
                        variant="outline-secondary"
                        size="sm"
                        style={{
                          backgroundColor: availability.active ? '#2081e2' : '#1a1d29',
                          color: availability.active ? 'white' : '#8a939b',
                          border: `1px solid ${availability.active ? '#2081e2' : '#2c2f36'}`,
                          borderRadius: '20px',
                          padding: '8px 16px',
                          fontSize: '13px',
                          fontWeight: '500',
                          transition: 'all 0.2s ease',
                          whiteSpace: 'nowrap'
                        }}
                        onMouseEnter={(e) => {
                          if (!availability.active) {
                            e.target.style.backgroundColor = '#2c2f36';
                            e.target.style.borderColor = '#3c3f46';
                            e.target.style.color = 'white';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!availability.active) {
                            e.target.style.backgroundColor = '#1a1d29';
                            e.target.style.borderColor = '#2c2f36';
                            e.target.style.color = '#8a939b';
                          }
                        }}
                      >
                        {availability.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ 
                  height: '1px',
                  backgroundColor: '#2c2f36',
                  margin: '20px 0'
                }} />
                
                {/* Location */}
                <div className="mb-4">
                  <h6 style={{ 
                    color: 'white', 
                    margin: '0 0 16px 0', 
                    fontSize: '15px',
                    fontWeight: '600'
                  }}>
                    Location
                  </h6>
                  <Form.Select 
                    style={{
                      backgroundColor: '#1a1d29',
                      border: '1px solid #2c2f36',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      fontSize: '14px',
                      color: '#8a939b',
                      transition: 'all 0.2s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#2081e2';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#2c2f36';
                    }}
                  >
                    <option value="">All (66) Locations</option>
                    <option value="new-york">New York</option>
                    <option value="california">California</option>
                    <option value="florida">Florida</option>
                    <option value="texas">Texas</option>
                  </Form.Select>
                </div>

                {/* Divider */}
                <div style={{ 
                  height: '1px',
                  backgroundColor: '#2c2f36',
                  margin: '20px 0'
                }} />
                
                {/* Property Status */}
                <div className="mb-4">
                  <h6 style={{ 
                    color: 'white', 
                    margin: '0 0 16px 0', 
                    fontSize: '15px',
                    fontWeight: '600'
                  }}>
                    Property Status
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {[
                      { value: 'all', label: 'All', active: true },
                      { value: 'rented', label: 'Rented' },
                      { value: 'seeking', label: 'Seeking Tenant' },
                      { value: 'sale-process', label: 'In Sale Process' },
                      { value: 'sold', label: 'Sold' }
                    ].map((status) => (
                      <Button
                        key={status.value}
                        variant="outline-secondary"
                        size="sm"
                        style={{
                          backgroundColor: status.active ? '#2081e2' : '#1a1d29',
                          color: status.active ? 'white' : '#8a939b',
                          border: `1px solid ${status.active ? '#2081e2' : '#2c2f36'}`,
                          borderRadius: '20px',
                          padding: '8px 16px',
                          fontSize: '13px',
                          fontWeight: '500',
                          transition: 'all 0.2s ease',
                          whiteSpace: 'nowrap'
                        }}
                        onMouseEnter={(e) => {
                          if (!status.active) {
                            e.target.style.backgroundColor = '#2c2f36';
                            e.target.style.borderColor = '#3c3f46';
                            e.target.style.color = 'white';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!status.active) {
                            e.target.style.backgroundColor = '#1a1d29';
                            e.target.style.borderColor = '#2c2f36';
                            e.target.style.color = '#8a939b';
                          }
                        }}
                      >
                        {status.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Footer Buttons */}
              <div 
                style={{
                  position: 'sticky',
                  bottom: 0,
                  backgroundColor: '#1a1d29',
                  borderTop: '1px solid #2c2f36',
                  padding: '20px 24px'
                }}
              >
                <div className="d-flex gap-3">
                  <Button
                    variant="outline-secondary"
                    style={{
                      backgroundColor: 'transparent',
                      border: '1px solid #2c2f36',
                      borderRadius: '8px',
                      padding: '12px 20px',
                      color: '#8a939b',
                      fontWeight: '600',
                      fontSize: '13px',
                      flex: 1,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#2c2f36';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#8a939b';
                    }}
                  >
                    CLEAR FILTERS
                  </Button>
                  <Button
                    style={{
                      backgroundColor: '#2081e2',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '12px 20px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '13px',
                      flex: 2,
                      transition: 'all 0.2s ease'
                    }}
                    onClick={() => setShowFilterSidebar(false)}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#1868b7';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#2081e2';
                    }}
                  >
                    SHOW 465 RESULTS
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default ProductShowcase;
