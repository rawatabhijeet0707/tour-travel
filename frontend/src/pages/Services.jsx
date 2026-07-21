import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Hotel, Car, Map, Umbrella, Camera, CreditCard, Headphones, Shield, Clock, Globe, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Plane,
      title: 'Flight Booking',
      description: 'Book domestic and international flights with the best airlines. We offer competitive prices, flexible schedules, and 24/7 support for all your flight needs.',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80',
      features: ['Domestic & International', 'Best Price Guarantee', 'Flexible Cancellation', '24/7 Support']
    },
    {
      icon: Hotel,
      title: 'Hotel Reservations',
      description: 'Find and book the perfect accommodation from luxury resorts to budget-friendly hotels. Our partnerships ensure exclusive deals and premium amenities.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
      features: ['Luxury & Budget Options', 'Exclusive Deals', 'Verified Properties', 'Instant Confirmation']
    },
    {
      icon: Car,
      title: 'Car Rentals',
      description: 'Explore destinations at your own pace with our car rental services. Choose from a wide range of vehicles with flexible pickup and drop-off options.',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400&q=80',
      features: ['Wide Vehicle Selection', 'Flexible Pickup', 'Insurance Included', 'Competitive Rates']
    },
    {
      icon: Map,
      title: 'Tour Packages',
      description: 'Discover curated tour packages designed by travel experts. From cultural experiences to adventure tours, we have something for every traveler.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80',
      features: ['Expert-Guided Tours', 'Customizable Itineraries', 'Group & Solo Options', 'All-Inclusive Packages']
    },
    {
      icon: Umbrella,
      title: 'Travel Insurance',
      description: 'Protect your trip with comprehensive travel insurance. Cover medical emergencies, trip cancellations, lost luggage, and more for peace of mind.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      features: ['Medical Coverage', 'Trip Cancellation', 'Lost Luggage', '24/7 Emergency Support']
    },
    {
      icon: Camera,
      title: 'Photography Tours',
      description: 'Capture stunning moments with our photography tours. Led by professional photographers, these tours take you to the most photogenic destinations.',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=400&q=80',
      features: ['Professional Guides', 'Best Locations', 'Small Groups', 'Photo Editing Tips']
    },
    {
      icon: CreditCard,
      title: 'Visa Assistance',
      description: 'Navigate visa requirements effortlessly with our visa assistance services. We help you prepare documents and guide you through the application process.',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&q=80',
      features: ['Document Preparation', 'Application Guidance', 'Expert Consultation', 'Fast Processing']
    },
    {
      icon: Headphones,
      title: '24/7 Customer Support',
      description: 'Our dedicated support team is available around the clock to assist you with any queries, changes, or emergencies during your journey.',
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=400&q=80',
      features: ['Round-the-Clock Support', 'Multi-Language', 'Emergency Assistance', 'Quick Response']
    }
  ];

  const whyChooseUs = [
    { icon: Shield, title: 'Secure Booking', desc: 'Your payments and personal information are protected with advanced security measures' },
    { icon: Clock, title: 'Time Saving', desc: 'We handle all the planning so you can focus on enjoying your trip' },
    { icon: Globe, title: 'Global Network', desc: 'Partners in over 50 countries ensure seamless travel experiences worldwide' },
    { icon: Users, title: 'Expert Team', desc: 'Our travel consultants have years of experience and local knowledge' }
  ];

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Travgo offers a comprehensive range of travel services designed to make your journey seamless and memorable. From flight bookings to hotel reservations, tour packages to travel insurance, we handle every aspect of your trip.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our team of travel experts is dedicated to providing personalized service, ensuring that every detail of your journey is taken care of with precision and care.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800" alt="Services" className="rounded-3xl shadow-2xl object-cover h-[500px] w-full" />
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 text-center"
            >
              <item.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Services Grid */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img src={service.image} alt={service.title} className="w-full h-40 object-cover" />
              <div className="p-6">
                <service.icon className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
                <ul className="space-y-1">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-xs text-gray-500 flex items-center">
                      <span className="w-1 h-1 bg-blue-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500 to-teal-600 rounded-3xl p-12 text-center text-white"
        >
          <Plane className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Let us help you plan the perfect trip. Contact our travel experts today for personalized recommendations and exclusive deals.
          </p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            Get Started
          </button>
        </motion.div>

      </div>
    </div>
  );
};
export default Services;
