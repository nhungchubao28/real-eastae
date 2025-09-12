import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { PAYMENT_METHODS } from '../config/constants';
import './BuyPropertyModal.css';

const BuyPropertyModal = ({ 
  show, 
  onHide, 
  property, 
  currentImageIndex, 
  setCurrentImageIndex,
  handleBlockchainPurchase,
  isProcessing,
  txStatus
}) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('ETH');
  const [purchaseAmount, setPurchaseAmount] = useState('');

  // Create payment methods with required properties for the modal
  const modalPaymentMethods = PAYMENT_METHODS.map(method => ({
    ...method,
    className: `modern-${method.id.toLowerCase()}-icon`
  }));

  const calculateTokens = () => {
    if (!purchaseAmount) return '100.000';
    
    if (selectedPaymentMethod === 'ETH') {
      return ((parseFloat(purchaseAmount) * 1500) / 0.075).toFixed(3);
    } else {
      return (parseFloat(purchaseAmount) / 0.075).toFixed(3);
    }
  };

  const getMinimumAmount = () => {
    return selectedPaymentMethod === 'ETH' ? 0.05 : 75;
  };

  const getDefaultAmount = () => {
    return selectedPaymentMethod === 'ETH' ? '0.05' : '75';
  };

  const handlePurchase = () => {
    // Pass the purchase data to the parent component
    handleBlockchainPurchase({
      amount: purchaseAmount,
      paymentMethod: selectedPaymentMethod,
      tokens: calculateTokens()
    });
  };

  const isValidAmount = () => {
    if (!purchaseAmount) return false;
    const amount = parseFloat(purchaseAmount);
    return amount >= getMinimumAmount();
  };

  return (
    <Modal 
      show={show} 
      onHide={onHide}
      centered
      size="lg"
      className="modern-property-modal"
      style={{ zIndex: 1050 }}
    >
      <Modal.Header className="modern-modal-header">
        <div>
          <h1>{property?.name || 'Modern Skyline Residence'}</h1>
          <p>{property?.location || 'Premium Real Estate Property'}</p>
        </div>
        <button 
          className="btn-close btn-close-white"
          onClick={onHide}
          style={{ background: 'none', border: 'none', fontSize: '20px', color: 'white' }}
        >
          ×
        </button>
      </Modal.Header>

      <Modal.Body className="modern-modal-body">
        <div className="modern-main-content">
          {/* Property Images Section */}
          <div className="modern-property-images">
            <div className="modern-main-image">
              <img 
                src={property?.images[currentImageIndex] || property?.images[0]} 
                alt={property?.name}
              />
            </div>
            
            <div className="modern-thumbnail-grid">
              {property?.images.slice(0, 3).map((image, index) => (
                <div 
                  key={index}
                  className="modern-thumbnail" 
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <img src={image} alt={`${property?.name} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
          
          {/* Purchase Section */}
          <div className="modern-purchase-section">
            <h2>Pay with</h2>
            
            {/* Payment Method Selection */}
            <div className="modern-payment-options">
              {modalPaymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`modern-payment-btn ${selectedPaymentMethod === method.symbol ? 'active' : ''}`}
                  onClick={() => setSelectedPaymentMethod(method.symbol)}
                >
                  <div className={`modern-payment-icon ${method.className}`}>
                    <img 
                      src={method.logo} 
                      alt={method.name} 
                      style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                    />
                  </div>
                  <span>{method.symbol}</span>
                </div>
              ))}
            </div>
            
            {/* Amount Input */}
            <div className="modern-amount-section">
              <h3>Amount</h3>
              <div className="modern-amount-input">
                <input 
                  type="number" 
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  min={getMinimumAmount()}
                  step={selectedPaymentMethod === 'ETH' ? 0.01 : 1}
                  placeholder={getDefaultAmount()}
                />
                <span className="modern-currency-label">{selectedPaymentMethod}</span>
              </div>
              <div className="modern-minimum-text">
                minimum {selectedPaymentMethod === 'ETH' ? '0.05 ETH' : `75 ${selectedPaymentMethod}`}
              </div>
            </div>
            
            {/* Investment Summary */}
            <div className="modern-summary-section">
              <h3>Summary</h3>
              <div className="modern-summary-row">
                <span>Token Price</span>
                <span>0.075$</span>
              </div>
              <div className="modern-summary-row">
                <span>Tokens</span>
                <span>{calculateTokens().toLocaleString()}</span>
              </div>
              <div className="modern-summary-row total">
                <span>Total</span>
                <span>{purchaseAmount || getDefaultAmount()} {selectedPaymentMethod}</span>
              </div>
            </div>
            
            {/* Purchase Button */}
            <button 
              className="modern-purchase-btn"
              onClick={handlePurchase}
              disabled={isProcessing || !isValidAmount()}
            >
              {isProcessing ? (
                'Processing Transaction...'
              ) : txStatus === 'success' ? (
                'Transaction Successful!'
              ) : txStatus === 'failed' ? (
                'Transaction Failed'
              ) : (
                'Complete Purchase'
              )}
            </button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default BuyPropertyModal;