import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Gallery = () => {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/gallery?limit=30').then(res => {
      setGallery(res.data.data || []);
      setLoading(false);
    }).catch(console.error);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Travel Gallery</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Memories captured around the world by our community.</p>
        </div>
        
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {loading ? (
            [1,2,3,4,5,6,7,8].map(i => <div key={i} className="bg-white animate-pulse h-64 rounded-2xl w-full break-inside-avoid"></div>)
          ) : gallery.length > 0 ? gallery.map(item => (
            <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} key={item.id} className="relative group rounded-2xl overflow-hidden cursor-pointer break-inside-avoid mb-4">
              <img src={item.image ? (item.image ? (item.image.startsWith('http') ? item.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${item.image}`) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${item.image}`) : `https://source.unsplash.com/random/400x${400 + Math.floor(Math.random()*400)}/?travel`} alt={item.title} className="w-full h-auto object-cover group-hover:scale-110 transition duration-700" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <p className="text-white font-bold text-center">{item.title || 'Beautiful Destination'}</p>
              </div>
            </motion.div>
          )) : (
            <div className="col-span-full text-center py-20 text-gray-500">No gallery images available.</div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Gallery;