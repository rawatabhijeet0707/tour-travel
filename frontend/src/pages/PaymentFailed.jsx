import React from 'react';
import { motion } from 'framer-motion';

const PaymentFailed = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-12"
    >
      <h1 className="text-4xl font-bold text-gray-900 mb-6">PaymentFailed Page</h1>
      <p className="text-gray-600">This is the PaymentFailed view.</p>
    </motion.div>
  );
};

export default PaymentFailed;
