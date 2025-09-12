// Mock properties data
export const mockProperties = [
  {
    id: 1,
    name: "Cottage «Forrest 1»",
    propertyType: "Cottage",
    purchasePrice: 74275,
    purchasePriceETH: 29.71,
    anticipatedRent: 850,
    anticipatedRentETH: 0.34,
    propertyLeverage: "0%",
    remainingInvestmentAmount: 74275,
    remainingInvestmentETH: 29.71,
    funded: 0,
    investors: 0,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 850,
    yearBuilt: 2023,
    location: "Forest Hills, Colorado",
    coordinates: {
      lat: 39.7097,
      lng: -105.2844
    },
    description: "Cozy wooden cottage nestled in the forest, perfect for nature lovers seeking tranquility. This tokenized real estate investment offers fractional ownership through blockchain technology.",
    images: [
      require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
      require("../images/properties/david-kovalenko-9-qFzV9a2Zc-unsplash.webp"),
    ],
    features: ["Forest Location", "Wooden Construction", "Eco-Friendly", "Remote Area"],
    smartContract: {
      address: "0x1234567890123456789012345678901234567890",
      totalTokens: 74275,
      availableTokens: 74275,
      minInvestment: 0.05
    },
    financials: {
      purchasePrice: 74275,
      purchasePriceETH: 29.71,
      anticipatedRent: 850,
      anticipatedRentETH: 0.34,
      capRate: 13.7,
      annualReturn: 13.7,
      netOperatingIncome: 10200,
      operatingExpenses: 0,
      holdPeriod: "3-5 years",
      grossRentMultiplier: 7.3
    },
    propertyDetails: {
      propertyId: "FOR001",
      lotSize: "0.5 acres",
      propertyTax: 892,
      insurance: 1200
    },
    performance: {
      occupancyRate: 100,
      rentGrowth: 3.5,
      propertyAppreciation: 5.2,
      totalReturn: 18.9,
      distributionYield: 13.7,
      appreciation: 5.2
    }
  },
  {
    id: 2,
    name: "Freshness",
    propertyType: "Apartment",
    purchasePrice: 37025,
    purchasePriceETH: 14.81,
    anticipatedRent: 650,
    anticipatedRentETH: 0.26,
    propertyLeverage: "25%",
    remainingInvestmentAmount: 37025,
    remainingInvestmentETH: 14.81,
    funded: 15,
    investors: 3,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1200,
    yearBuilt: 2020,
    location: "Downtown Kiev, Ukraine",
    coordinates: {
      lat: 50.4501,
      lng: 30.5234
    },
    description: "Modern residential building with contemporary design and premium amenities located in the heart of Kiev. Features modern architecture and access to urban conveniences.",
    images: [
      require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
      require("../images/properties/david-kovalenko-9-qFzV9a2Zc-unsplash.webp"),
    ],
    features: ["Modern Design", "City Access", "Premium Amenities", "Urban Living", "Contemporary"],
    smartContract: {
      address: "0x2345678901234567890123456789012345678901",
      totalTokens: 37025,
      availableTokens: 31471,
      minInvestment: 0.05
    },
    financials: {
      purchasePrice: 37025,
      purchasePriceETH: 14.81,
      anticipatedRent: 650,
      anticipatedRentETH: 0.26,
      capRate: 21.0,
      annualReturn: 21.0,
      netOperatingIncome: 7800,
      operatingExpenses: 1500,
      holdPeriod: "5-7 years",
      grossRentMultiplier: 4.7
    },
    propertyDetails: {
      propertyId: "FRS002",
      lotSize: "0.15 acres",
      propertyTax: 1245,
      insurance: 980
    },
    performance: {
      occupancyRate: 95,
      rentGrowth: 4.2,
      propertyAppreciation: 6.8,
      totalReturn: 27.8,
      distributionYield: 21.0,
      appreciation: 6.8
    }
  },
  {
    id: 3,
    name: "Wish House",
    propertyType: "House",
    purchasePrice: 41550,
    purchasePriceETH: 16.62,
    anticipatedRent: 780,
    anticipatedRentETH: 0.31,
    propertyLeverage: "15%",
    remainingInvestmentAmount: 41550,
    remainingInvestmentETH: 16.62,
    funded: 22,
    investors: 7,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 1500,
    yearBuilt: 2019,
    location: "Residential District, Ukraine",
    coordinates: {
      lat: 50.4547,
      lng: 30.5238
    },
    description: "Elegant family home with spacious interiors and beautiful garden views. Perfect for families seeking comfort and tranquility in a residential neighborhood.",
    images: [
      require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
      require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      require("../images/properties/david-kovalenko-9-qFzV9a2Zc-unsplash.webp"),
    ],
    features: ["Family Home", "Garden View", "Spacious", "Elegant Design", "Premium Location"],
    smartContract: {
      address: "0x3456789012345678901234567890123456789012",
      totalTokens: 41550,
      availableTokens: 32409,
      minInvestment: 0.05
    },
    financials: {
      purchasePrice: 41550,
      purchasePriceETH: 16.62,
      anticipatedRent: 780,
      anticipatedRentETH: 0.31,
      capRate: 22.5,
      annualReturn: 22.5,
      netOperatingIncome: 9360,
      operatingExpenses: 1200,
      holdPeriod: "4-6 years",
      grossRentMultiplier: 4.4
    },
    propertyDetails: {
      propertyId: "WSH003",
      lotSize: "0.3 acres",
      propertyTax: 987,
      insurance: 1100
    },
    performance: {
      occupancyRate: 98,
      rentGrowth: 3.8,
      propertyAppreciation: 5.5,
      totalReturn: 28.0,
      distributionYield: 22.5,
      appreciation: 5.5
    }
  },
  {
    id: 4,
    name: "Spruce",
    propertyType: "Villa",
    purchasePrice: 42525,
    purchasePriceETH: 17.01,
    anticipatedRent: 820,
    anticipatedRentETH: 0.33,
    propertyLeverage: "20%",
    remainingInvestmentAmount: 42525,
    remainingInvestmentETH: 17.01,
    funded: 8,
    investors: 2,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1300,
    yearBuilt: 2021,
    location: "Premium District, Colorado",
    coordinates: {
      lat: 39.7392,
      lng: -104.9903
    },
    description: "Stunning architectural masterpiece with unique design and luxury finishes. This premium villa showcases innovative architecture and high-end materials throughout.",
    images: [
      require("../images/properties/david-kovalenko-9-qFzV9a2Zc-unsplash.webp"),
      require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
    ],
    features: ["Unique Design", "Luxury Finishes", "Architectural Marvel", "Premium Materials", "Artistic"],
    smartContract: {
      address: "0x4567890123456789012345678901234567890123",
      totalTokens: 42525,
      availableTokens: 39123,
      minInvestment: 0.05
    },
    financials: {
      purchasePrice: 42525,
      purchasePriceETH: 17.01,
      anticipatedRent: 820,
      anticipatedRentETH: 0.33,
      capRate: 23.1,
      annualReturn: 23.1,
      netOperatingIncome: 9840,
      operatingExpenses: 1320,
      holdPeriod: "3-5 years",
      grossRentMultiplier: 4.3
    },
    propertyDetails: {
      propertyId: "SPR004",
      lotSize: "0.4 acres",
      propertyTax: 1156,
      insurance: 1350
    },
    performance: {
      occupancyRate: 92,
      rentGrowth: 4.5,
      propertyAppreciation: 7.2,
      totalReturn: 30.3,
      distributionYield: 23.1,
      appreciation: 7.2
    }
  },
  {
    id: 5,
    name: "Residence Rybna",
    propertyType: "Residence",
    purchasePrice: 74275,
    purchasePriceETH: 29.71,
    anticipatedRent: 1200,
    anticipatedRentETH: 0.48,
    propertyLeverage: "10%",
    remainingInvestmentAmount: 74275,
    remainingInvestmentETH: 29.71,
    funded: 35,
    investors: 12,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 1800,
    yearBuilt: 2022,
    location: "Prestigious District, Ukraine",
    coordinates: {
      lat: 50.4412,
      lng: 30.5180
    },
    description: "Prestigious residence with luxury amenities and prime location access. This high-end property offers executive living with premium finishes and exclusive neighborhood benefits.",
    images: [
      require("../images/properties/house_big-1.webp"),
      require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
    ],
    features: ["Prestigious", "Luxury Amenities", "Prime Location", "High-End", "Executive"],
    smartContract: {
      address: "0x5678901234567890123456789012345678901234",
      totalTokens: 74275,
      availableTokens: 48279,
      minInvestment: 0.05
    },
    financials: {
      purchasePrice: 74275,
      purchasePriceETH: 29.71,
      anticipatedRent: 1200,
      anticipatedRentETH: 0.48,
      capRate: 19.4,
      annualReturn: 19.4,
      netOperatingIncome: 14400,
      operatingExpenses: 2100,
      holdPeriod: "5-8 years",
      grossRentMultiplier: 5.2
    },
    propertyDetails: {
      propertyId: "RRY005",
      lotSize: "0.6 acres",
      propertyTax: 1678,
      insurance: 1850
    },
    performance: {
      occupancyRate: 100,
      rentGrowth: 5.1,
      propertyAppreciation: 8.3,
      totalReturn: 27.7,
      distributionYield: 19.4,
      appreciation: 8.3
    }
  },
  {
    id: 6,
    name: "Blue Sky",
    propertyType: "Modern Home",
    purchasePrice: 43275,
    purchasePriceETH: 17.31,
    anticipatedRent: 870,
    anticipatedRentETH: 0.35,
    propertyLeverage: "30%",
    remainingInvestmentAmount: 43275,
    remainingInvestmentETH: 17.31,
    funded: 12,
    investors: 4,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1250,
    yearBuilt: 2020,
    location: "Skyline District, Ukraine",
    coordinates: {
      lat: 50.4489,
      lng: 30.5252
    },
    description: "Contemporary home with panoramic views and modern architectural elements. Features open-plan design and stunning skyline access with modern conveniences.",
    images: [
      require("../images/properties/house_big.webp"),
      require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
    ],
    features: ["Panoramic Views", "Modern Architecture", "Skyline Access", "Contemporary", "Open Plan"],
    smartContract: {
      address: "0x6789012345678901234567890123456789012345",
      totalTokens: 43275,
      availableTokens: 38082,
      minInvestment: 0.05
    },
    financials: {
      purchasePrice: 43275,
      purchasePriceETH: 17.31,
      anticipatedRent: 870,
      anticipatedRentETH: 0.35,
      capRate: 24.1,
      annualReturn: 24.1,
      netOperatingIncome: 10440,
      operatingExpenses: 1380,
      holdPeriod: "4-6 years",
      grossRentMultiplier: 4.1
    },
    propertyDetails: {
      propertyId: "BSY006",
      lotSize: "0.25 acres",
      propertyTax: 1089,
      insurance: 1150
    },
    performance: {
      occupancyRate: 96,
      rentGrowth: 4.8,
      propertyAppreciation: 6.5,
      totalReturn: 30.6,
      distributionYield: 24.1,
      appreciation: 6.5
    }
  }
];

// Blockchain configuration constants
export const BLOCKCHAIN_CONFIG = {
  recipientAddress: '0x6BCBBd82710dd8149974263107644BE1AA5A3Ae3',
  gasLimit: '0x5208', // 21000 gas limit for simple transfer
  gasPrice: '0x09184e72a000', // 10 gwei
  etherscanBaseUrl: 'https://sepolia.etherscan.io/tx/'
};

// Toast notification configurations
export const TOAST_CONFIG = {
  position: "top-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

export const SUCCESS_TOAST_CONFIG = {
  ...TOAST_CONFIG,
  autoClose: 8000,
};