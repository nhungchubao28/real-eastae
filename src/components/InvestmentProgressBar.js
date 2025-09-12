import React from 'react';
import { ProgressBar } from 'react-bootstrap';
import { getProgressBarColor, getInvestmentMilestone } from '../utils/investmentUtils';

const InvestmentProgressBar = ({ 
  progress, 
  totalInvested, 
  targetAmount = 200000,
  showLabel = true,
  showAmount = true,
  size = 'normal', // 'small', 'normal', 'large'
  className = ''
}) => {
  const progressColor = getProgressBarColor(progress);
  const milestone = getInvestmentMilestone(progress);
  
  const sizeClasses = {
    small: 'progress-sm',
    normal: '',
    large: 'progress-lg'
  };
  
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className={`investment-progress ${className}`}>
      {showLabel && (
        <div className="d-flex justify-content-between align-items-center mb-1">
          <small style={{ color: '#8a939b', fontSize: '12px' }}>
            Investment Progress
          </small>
          <small style={{ color: '#8a939b', fontSize: '11px' }}>
            {milestone}
          </small>
        </div>
      )}
      
      <ProgressBar 
        now={progress} 
        className={`mb-1 ${sizeClasses[size]}`}
        style={{ 
          height: size === 'small' ? '4px' : size === 'large' ? '12px' : '8px',
          backgroundColor: '#1a1b23'
        }}
      >
        <ProgressBar 
          now={progress} 
          style={{ 
            backgroundColor: progressColor,
            transition: 'all 0.3s ease'
          }} 
        />
      </ProgressBar>
      
      {showAmount && (
        <div className="d-flex justify-content-between align-items-center">
          <small style={{ color: '#fff', fontSize: '11px', fontWeight: '600' }}>
            {formatAmount(totalInvested)}
          </small>
          <small style={{ color: '#8a939b', fontSize: '10px' }}>
            {progress.toFixed(1)}% of {formatAmount(targetAmount)}
          </small>
        </div>
      )}
    </div>
  );
};

export default InvestmentProgressBar;