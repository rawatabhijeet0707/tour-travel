import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

const PaymentSuccess = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 max-w-lg w-full text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-24 h-24 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Your booking has been confirmed and payment was processed successfully. A confirmation email has been sent to you.
        </p>
        <div className="space-y-4">
          <Link to="/bookings" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition flex items-center justify-center shadow-lg shadow-blue-500/30">
            View My Bookings <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link to="/" className="w-full block bg-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-200 transition">
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
export default PaymentSuccess;
