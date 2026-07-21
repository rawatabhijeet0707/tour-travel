import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, UserCheck, Globe } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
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
            At Travgo, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our travel services. Please read this policy carefully.
          </p>
          <p className="text-gray-600 leading-relaxed">
            By using Travgo's services, you agree to the collection and use of information in accordance with this policy.
          </p>
        </motion.div>

        {/* Information We Collect */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Personal Information</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
              <li>Name, email address, phone number</li>
              <li>Payment information (processed securely)</li>
              <li>Passport and travel document details</li>
              <li>Preferences and travel history</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>IP address and device information</li>
              <li>Browsing behavior and usage patterns</li>
              <li>Cookies and similar technologies</li>
            </ul>
          </div>
        </motion.div>

        {/* How We Use Your Information */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Eye className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>To process bookings and reservations</li>
              <li>To provide customer support and assistance</li>
              <li>To send travel-related updates and offers</li>
              <li>To improve our services and user experience</li>
              <li>To comply with legal obligations</li>
              <li>To prevent fraud and ensure security</li>
            </ul>
          </div>
        </motion.div>

        {/* Data Security */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Data Security</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>SSL encryption for all data transmissions</li>
              <li>Secure payment processing with PCI compliance</li>
              <li>Regular security audits and updates</li>
              <li>Restricted access to personal data</li>
            </ul>
          </div>
        </motion.div>

        {/* Your Rights */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <UserCheck className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Your Rights</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Access and review your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </div>
        </motion.div>

        {/* Third-Party Services */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Third-Party Services</h2>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-gray-600 leading-relaxed mb-4">
              We may share your information with trusted third parties to facilitate our services:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Airlines and hotels for booking fulfillment</li>
              <li>Payment processors for secure transactions</li>
              <li>Travel insurance providers</li>
              <li>Service providers under strict confidentiality agreements</li>
            </ul>
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ul className="space-y-2">
            <li>Email: privacy@travgo.com</li>
            <li>Phone: +1 234 567 8900</li>
            <li>Address: 123 Travel Avenue, New York, NY 10012, USA</li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
};
export default PrivacyPolicy;
