import React from 'react';
import { motion } from 'framer-motion';
import { Row, Col } from 'react-bootstrap';

const FeatureCard = ({ feature, delay }) => (
  <motion.div
    className="col-md-3 text-center mb-3"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05 }}
  >
    <motion.div 
      className="fs-1 mb-2"
      animate={feature.animation}
      transition={{ 
        duration: 2,
        repeat: Infinity,
        repeatDelay: 3,
        ...(feature.animation.rotate && { ease: "linear", duration: 4 })
      }}
    >
      {feature.icon}
    </motion.div>
    <h5 className="text-white fw-normal">{feature.title}</h5>
    <p className="gray-50 small">
      {feature.description}
    </p>
  </motion.div>
);

const FeaturesSection = ({ features }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <Row className="mt-5">
      <Col>
        <div className="text-center mb-4">
          <motion.h3 
            className="text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Why Choose Crypto Payments?
          </motion.h3>
        </div>
        <Row>
          {features.map((feature, index) => (
            <FeatureCard 
              key={feature.title}
              feature={feature}
              delay={0.1 + (index * 0.1)}
            />
          ))}
        </Row>
      </Col>
    </Row>
  </motion.div>
);

export default FeaturesSection;