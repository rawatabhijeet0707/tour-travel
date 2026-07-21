import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { MapPin } from 'lucide-react';

const Destinations = () => {
  const [dests, setDests] = useState([]);

  useEffect(() => {
    api.get('/destinations?limit=20').then(res => setDests(res.data.data || [])).catch(console.error);
  }, []);

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Discover Destinations</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">From pristine beaches to bustling cities, explore our worldwide footprint.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {dests.length > 0 ? dests.map(dest => (
            <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} key={dest.id} className="relative rounded-2xl overflow-hidden group h-80 cursor-pointer shadow-md hover:shadow-2xl transition duration-300">
              <img src={dest.image ? (dest.image ? (dest.image.startsWith('http') ? dest.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${dest.image}`) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${dest.image}`) : `https://source.unsplash.com/random/400x600/?${dest.city || dest.country || 'landscape'}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={dest.city} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-white text-2xl font-bold">{dest.city || dest.country}</h3>
                <p className="text-gray-200 flex items-center mt-1 text-sm"><MapPin className="w-4 h-4 mr-1"/> {dest.country}</p>
              </div>
            </motion.div>
          )) : (
            [1,2,3,4,5,6,7,8].map(i => <div key={i} className="bg-gray-100 animate-pulse h-80 rounded-2xl"></div>)
          )}
        </div>
      </div>
    </div>
  );
};
export default Destinations;
