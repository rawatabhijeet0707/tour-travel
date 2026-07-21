import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Globe, Building2, Award, Users, Target } from 'lucide-react';

const Partners = () => {
  const partners = [
    { name: 'Marriott Hotels', logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=200&q=80', description: 'Premium accommodation partner worldwide' },
    { name: 'Emirates Airlines', logo: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=200&q=80', description: 'Global flight services partner' },
    { name: 'Hertz Car Rental', logo: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=200&q=80', description: 'Ground transportation solutions' },
    { name: 'TripAdvisor', logo: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=200&q=80', description: 'Travel reviews and recommendations' },
    { name: 'Visa', logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=200&q=80', description: 'Payment and financial services' },
    { name: 'National Geographic', logo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=200&q=80', description: 'Adventure and exploration content' }
  ];

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Partners</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Travgo has built strategic partnerships with leading companies across the travel industry to deliver exceptional experiences. Our network of trusted partners ensures that every aspect of your journey is handled by the best in the business.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              From luxury hotel chains to global airlines, local tour operators to payment processors, we work with industry leaders who share our commitment to excellence and customer satisfaction.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Partners" className="rounded-3xl shadow-2xl object-cover h-[500px] w-full" />
          </motion.div>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: Globe, title: 'Global Network', desc: 'Partners in over 50 countries worldwide' },
            { icon: Award, title: 'Quality Assurance', desc: 'Only the best service providers' },
            { icon: Users, title: 'Exclusive Deals', desc: 'Special rates for our customers' }
          ].map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-50 rounded-2xl p-8 text-center"
            >
              <benefit.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Partners Grid */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Trusted Partners</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <img src={partner.logo} alt={partner.name} className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{partner.name}</h3>
                  <p className="text-sm text-gray-500">{partner.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
        >
          <Target className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Become a Partner</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">Join our network of industry leaders and grow your business with Travgo</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            Contact Us
          </button>
        </motion.div>

      </div>
    </div>
  );
};
export default Partners;
