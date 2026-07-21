import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Travgo</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We believe that travel is the ultimate catalyst for personal growth, connection, and joy. Founded in 2010, Travgo has grown from a small passionate team of globetrotters to an award-winning travel agency helping thousands discover the world's most breathtaking destinations.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our mission is to curate premium, hassle-free travel experiences. From securing luxury accommodations to planning immersive local tours, we handle every detail so you can focus on making memories.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&q=80&w=800" alt="About us" className="rounded-3xl shadow-2xl object-cover h-[500px] w-full" />
          </motion.div>
        </div>

      </div>
    </div>
  );
};
export default About;
