import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductShowcase from '../components/checkout/ProductShowcase';
import PaymentMethodsDisplay from '../components/PaymentMethodsDisplay';
import FeaturesSection from '../components/FeaturesSection';
import '../components/checkout/checkout.css';
import heroImage from '../images/hero-marketplace.png';
import { motion } from 'framer-motion';
import AnimationTitles from '../components/functions/AnimationTitles';
import { PAYMENT_METHODS, MARKETPLACE_FEATURES } from '../config/constants';

// Main Marketplace Demo Component
const MarketplaceDemoContent = () => {
  return (
    <div className="crypto-checkout">
      {/* Hero Section */}
      <div 
        className="hero-section position-relative loading"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Container>
          <Row>
            <Col>
              <motion.div 
                className="text-center text-white"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <AnimationTitles 
                    title="Real Estate Investment, Crypto-Powered Passive Income!"
                    className="title mx-auto mb-4"
                    style={{
                      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)',
                      fontSize: '48px',
                      maxWidth: '900px'
                    }}
                  />
                </motion.div>
                <motion.p 
                  className="gray-50 mt-3 fs-5"
                  style={{
                    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)',
                    maxWidth: '800px',
                    margin: '0 auto'
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  Experience seamless cryptocurrency payments for premium real estate properties
                </motion.p>
                
                <PaymentMethodsDisplay paymentMethods={PAYMENT_METHODS} />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </div>

      <Container fluid className="py-5">
        <Row>
          <Col>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <ProductShowcase />
            </motion.div>
          </Col>
        </Row>

      <FeaturesSection features={MARKETPLACE_FEATURES} />

      {/* Demo Notice */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Row className="mt-4">
          <Col>
            <div className="alert alert-info text-center">
              <h6 className="text-white">📋 Demo Notice</h6>
              <p className="mb-0 gray-50">
                This is a demonstration of crypto checkout functionality. 
                Transactions are simulated and no real payments will be processed.
                Connect your wallet on a testnet for safe testing.
              </p>
            </div>
          </Col>
        </Row>
      </motion.div>
    </Container>
    </div>
  );
};

const MarketplaceDemo = MarketplaceDemoContent;

export default MarketplaceDemo;
