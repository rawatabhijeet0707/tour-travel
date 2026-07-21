import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, MapPin, Calendar } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'New York, USA',
      date: 'March 2024',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      package: 'Bali Paradise Tour',
      text: 'Absolutely incredible experience! The team at Travgo planned everything perfectly. From the luxury villa to the private tours, every detail was taken care of. Will definitely book again!',
      destinationImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Michael Chen',
      location: 'Singapore',
      date: 'February 2024',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      package: 'European Adventure',
      text: 'The European tour exceeded all expectations. Our guide was knowledgeable, the accommodations were top-notch, and the itinerary was perfectly balanced. Highly recommend Travgo!',
      destinationImage: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Emily Rodriguez',
      location: 'London, UK',
      date: 'January 2024',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
      package: 'Maldives Escape',
      text: 'Our honeymoon in the Maldives was magical, thanks to Travgo. They arranged everything from flights to the overwater villa. The romantic dinner on the beach was unforgettable!',
      destinationImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'David Kim',
      location: 'Seoul, Korea',
      date: 'December 2023',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      package: 'Japan Discovery',
      text: 'Amazing trip to Japan! The cultural experiences, food tours, and temple visits were incredible. Travgo\'s attention to detail made this trip seamless and memorable.',
      destinationImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Anna Mueller',
      location: 'Berlin, Germany',
      date: 'November 2023',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      package: 'African Safari',
      text: 'The safari adventure was a dream come true! Seeing the Big Five up close was incredible. Our guides were professional and the lodges were luxurious. A once-in-a-lifetime experience!',
      destinationImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'James Wilson',
      location: 'Sydney, Australia',
      date: 'October 2023',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
      package: 'Greek Islands Cruise',
      text: 'The Greek islands cruise was perfect. The itinerary covered all the highlights, and the onboard experience was fantastic. Travgo made sure everything went smoothly from start to finish.',
      destinationImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const stats = [
    { number: '15,000+', label: 'Happy Travelers' },
    { number: '50+', label: 'Destinations' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '98%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Our Travelers Say</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Don't just take our word for it. Hear from thousands of satisfied travelers who have experienced unforgettable journeys with Travgo. Their stories inspire us to keep delivering exceptional travel experiences.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              From romantic honeymoons to family adventures, solo explorations to group tours, our travelers share their authentic experiences and memories made with Travgo.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800" alt="Testimonials" className="rounded-3xl shadow-2xl object-cover h-[500px] w-full" />
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 text-center"
            >
              <h3 className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Traveler Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img src={testimonial.destinationImage} alt={testimonial.package} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-3 h-3 mr-1" /> {testimonial.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-4">"{testimonial.text}"</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-blue-600 font-medium">{testimonial.package}</span>
                  <span className="text-gray-400">{testimonial.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-orange-500 to-pink-600 rounded-3xl p-12 text-center text-white"
        >
          <Quote className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Share Your Story</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Have you traveled with us? We'd love to hear about your experience and share it with fellow travelers.
          </p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            Submit Your Review
          </button>
        </motion.div>

      </div>
    </div>
  );
};
export default Testimonials;
