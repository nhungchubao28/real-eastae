// Utility functions untuk investment calculations

// Target funding untuk setiap properti
export const INVESTMENT_TARGET = 200000; // $200,000

// Menghitung total investment berdasarkan current bid ETH
export const calculateTotalInvestment = (property, ethPrice = 2500) => {
  // Menggunakan remainingInvestmentETH sebagai current bid ETH
  const currentBidETH = property.remainingInvestmentETH || property.purchasePriceETH || 0;
  const totalInvestedUSD = currentBidETH * ethPrice;
  
  return {
    currentBidETH,
    totalInvestedUSD,
    ethPrice
  };
};

// Menghitung progress berdasarkan target $200,000
export const calculateInvestmentProgress = (totalInvested) => {
  const progress = (totalInvested / INVESTMENT_TARGET) * 100;
  return Math.min(progress, 100); // Max 100%
};

// Menghitung sisa amount yang dibutuhkan untuk mencapai target
export const calculateRemainingToTarget = (totalInvested) => {
  return Math.max(INVESTMENT_TARGET - totalInvested, 0);
};

// Format investment amount dengan status (Updated to use current bid ETH)
export const formatInvestmentStatus = (property, ethPrice = 2500) => {
  const investmentData = calculateTotalInvestment(property, ethPrice);
  const totalInvested = investmentData.totalInvestedUSD;
  const currentBidETH = investmentData.currentBidETH;
  
  const progress = calculateInvestmentProgress(totalInvested);
  const remainingToTarget = calculateRemainingToTarget(totalInvested);
  
  // Convert remaining to ETH
  const remainingToTargetETH = remainingToTarget / ethPrice;
  
  return {
    totalInvested,
    totalInvestedETH: currentBidETH,
    currentBidETH, // Current bid in ETH
    progress,
    remainingToTarget,
    remainingToTargetETH,
    isFullyFunded: progress >= 100,
    targetAmount: INVESTMENT_TARGET,
    targetAmountETH: INVESTMENT_TARGET / ethPrice,
    ethPrice
  };
};

// Progress bar component utility
export const getProgressBarColor = (progress) => {
  if (progress < 25) return '#dc3545'; // Red
  if (progress < 50) return '#fd7e14'; // Orange  
  if (progress < 75) return '#ffc107'; // Yellow
  if (progress < 90) return '#20c997'; // Teal
  return '#28a745'; // Green
};

// Investment milestone labels
export const getInvestmentMilestone = (progress) => {
  if (progress === 0) return 'Not Started';
  if (progress < 25) return 'Early Stage';
  if (progress < 50) return 'Quarter Funded';
  if (progress < 75) return 'Half Funded';
  if (progress < 90) return 'Nearly Complete';
  if (progress < 100) return 'Almost Funded';
  return 'Fully Funded';
};