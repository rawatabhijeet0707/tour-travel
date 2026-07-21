import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, AlertCircle, Scale, Users, CreditCard } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <FileText className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Terms of Service</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Welcome to Travgo. By using our travel services, you agree to comply with and be bound by the following Terms of Service. Please read these terms carefully before using our platform.
          </p>
          <p className="text-gray-600 leading-relaxed">
            These terms govern your use of Travgo's website, mobile applications, and all related services. If you do not agree to these terms, please do not use our services.
          </p>
        </motion.div>

        {/* Services */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Our Services</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              Travgo provides the following services:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Flight booking and reservations</li>
              <li>Hotel accommodations and reservations</li>
              <li>Tour packages and travel planning</li>
              <li>Car rental services</li>
              <li>Travel insurance arrangements</li>
              <li>Visa assistance services</li>
              <li>Customer support and travel consultation</li>
            </ul>
          </div>
        </motion.div>

        {/* User Responsibilities */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">User Responsibilities</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              As a user of Travgo, you agree to:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Respect the rights of other users and service providers</li>
              <li>Not use our services for fraudulent or illegal activities</li>
              <li>Provide valid travel documents as required</li>
            </ul>
          </div>
        </motion.div>

        {/* Booking and Payments */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Booking and Payments</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Payment Terms</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
              <li>All prices are quoted in the currency specified at booking</li>
              <li>Payment must be received before confirmation of booking</li>
              <li>We accept major credit cards, debit cards, and bank transfers</li>
              <li>Additional fees may apply for certain payment methods</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Cancellation Policy</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Cancellation fees may apply based on timing and provider policies</li>
              <li>Refunds are processed according to individual service provider terms</li>
              <li>Force majeure events may have special cancellation provisions</li>
            </ul>
          </div>
        </motion.div>

        {/* Limitations of Liability */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Limitations of Liability</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              Travgo acts as an intermediary between travelers and service providers. We are not liable for:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Acts or omissions of third-party service providers</li>
              <li>Travel disruptions due to weather, strikes, or force majeure</li>
              <li>Loss or damage to personal property during travel</li>
              <li>Personal injury or accidents during travel</li>
              <li>Changes in government regulations or visa requirements</li>
            </ul>
          </div>
        </motion.div>

        {/* Dispute Resolution */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Scale className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Dispute Resolution</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              Any disputes arising from the use of our services shall be resolved through:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Direct negotiation between parties</li>
              <li>Mediation services if available</li>
              <li>Arbitration as specified in our arbitration agreement</li>
              <li>Courts of competent jurisdiction as a last resort</li>
            </ul>
          </div>
        </motion.div>

        {/* Modifications to Terms */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gray-50 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Modifications to Terms</h2>
          <p className="text-gray-600 leading-relaxed">
            Travgo reserves the right to modify these Terms of Service at any time. We will notify users of significant changes via email or through our platform. Continued use of our services after such modifications constitutes acceptance of the updated terms.
          </p>
        </motion.div>

        {/* Contact */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="mb-4">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <ul className="space-y-2">
            <li>Email: legal@travgo.com</li>
            <li>Phone: +1 234 567 8900</li>
            <li>Address: 123 Travel Avenue, New York, NY 10012, USA</li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
};
export default TermsOfService;
