import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { XCircle, RefreshCcw } from 'lucide-react';

const PaymentFailed = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 max-w-lg w-full text-center">
        <div className="flex justify-center mb-6">
          <XCircle className="w-24 h-24 text-red-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Failed</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          We couldn't process your payment. Please check your card details, ensure you have sufficient funds, or try a different payment method.
        </p>
        <div className="space-y-4">
          <button onClick={() => window.history.back()} className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition flex items-center justify-center shadow-lg shadow-red-500/30">
            <RefreshCcw className="w-4 h-4 mr-2" /> Try Again
          </button>
          <Link to="/contact" className="w-full block bg-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-200 transition">
            Contact Support
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
export default PaymentFailed;
