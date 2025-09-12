import React from 'react';
import { motion } from 'framer-motion';
import PaymentBadge from './PaymentBadge';

const PaymentMethodsDisplay = ({ paymentMethods }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 1.3 }}
    className="mt-4"
  >
    <p style={{
      color: '#8a939b',
      fontSize: '14px',
      textAlign: 'center',
      margin: '0 0 16px 0',
      fontWeight: '500'
    }}>
      Pay with Cryptocurrency
    </p>
    
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '24px',
      flexWrap: 'wrap',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      {paymentMethods.map((method) => (
        <PaymentBadge
          key={method.id}
          logo={method.logo}
          name={method.name}
        />
      ))}
    </div>
  </motion.div>
);

export default PaymentMethodsDisplay;