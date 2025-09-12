import React from 'react';

const PaymentBadge = ({ logo, name, className = "" }) => {
  return (
    <div 
      className={`payment-badge ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 20px',
        backgroundColor: 'rgba(32, 129, 226, 0.1)',
        borderRadius: '12px',
        border: '1px solid rgba(32, 129, 226, 0.2)'
      }}
    >
      <img 
        src={logo} 
        alt={name} 
        style={{ width: '24px', height: '24px' }}
      />
      <span style={{ 
        color: '#8a939b', 
        fontSize: '14px', 
        fontWeight: '500' 
      }}>
        {name}
      </span>
    </div>
  );
};

export default PaymentBadge;