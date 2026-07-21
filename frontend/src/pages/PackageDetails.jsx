import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, Star, Clock, Users, Calendar, Check, PlaneTakeoff, Heart, 
  Award, Globe, Shield, TrendingUp, Sparkles, CreditCard 
} from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const PackageDetails = () => {
  const { id } = useParams();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inWishlist, setInWishlist] = useState(false);
  const { user } = useAuth();
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(1);

  useEffect(() => {
    api.get(`/packages/${id}`).then(res => {
      setPkg(res.data);
      setLoading(false);
    }).catch(console.error);
  }, [id]);

  const handleAddToWishlist = async () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    try {
      await api.post('/wishlist', { packageId: id });
      setInWishlist(true);
      toast.success('Added to wishlist');
    } catch (err) {
      toast.error('Failed to add to wishlist');
    }
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  // Fallback image handler
  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000';
  };

  // Get image URL with fallback
  const getImageUrl = (pkg) => {
    if (pkg.image && pkg.image.startsWith('http')) return pkg.image;
    if (pkg.image) return `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${pkg.image}`;
    return 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000';
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex justify-center items-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <PlaneTakeoff className="w-8 h-8 text-blue-600 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="min-h-screen pt-24 pb-12 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Package not found</h1>
          <p className="text-gray-600 mb-6">The package you're looking for doesn't exist or has been removed.</p>
          <Link to="/packages" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
            Browse All Packages
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen pb-12">
      
      {/* Hero Section with Image */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <img 
            src={getImageUrl(pkg)} 
            alt={pkg.title} 
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-white/30">
                <Sparkles className="w-4 h-4 inline mr-2" />
                Featured Package
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                {pkg.title || 'Premium Tour Package'}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-white/90 text-lg">
                <span className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
                  <MapPin className="w-5 h-5 text-blue-400" /> 
                  {pkg.destination || 'Multiple Destinations'}
                </span>
                <span className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> 
                  4.8 (124 reviews)
                </span>
                <span className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
                  <Clock className="w-5 h-5 text-blue-300" /> 
                  {pkg.duration || 5} Days
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Overview & Highlights */}
          <div className="w-full lg:w-2/3 space-y-8">
            
            {/* Overview Card */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/30"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Globe className="w-6 h-6 text-blue-600" />
                Overview
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
                {pkg.description || 'Enjoy an unforgettable journey. Our package is designed to give you the most immersive experience in the region, complete with luxury stays, guided tours, and authentic local cuisine.'}
              </p>
            </motion.div>

            {/* Highlights Card */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/30"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-500" />
                Highlights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Guided city tours',
                  '5-Star accommodation',
                  'Daily breakfast and dinner',
                  'Airport transfers included',
                  'English-speaking tour guide',
                  'Skip-the-line entrance tickets'
                ].map((item, i) => (
                  <div key={i} className="flex items-start bg-gray-50/50 backdrop-blur-sm p-3 rounded-xl border border-gray-100/50">
                    <Check className="w-5 h-5 text-emerald-500 mr-3 mt-0.5 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Additional Info (optional) */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/30"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-600" />
                What's Included
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> Accommodation
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> Daily meals
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> Transportation
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> Tour guide
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> Entrance fees
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> 24/7 support
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Booking Widget */}
          <div className="w-full lg:w-1/3">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="sticky top-24 bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/30"
            >
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-sm text-gray-500 font-medium">Price per person</p>
                  <p className="text-4xl font-bold text-blue-600">₹{pkg.price || 999}</p>
                </div>
                <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
                  Best Price
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-gray-100/70">
                  <span className="flex items-center text-gray-600"><Clock className="w-5 h-5 mr-2" /> Duration</span>
                  <span className="font-semibold text-gray-900">{pkg.duration || 5} Days</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100/70">
                  <span className="flex items-center text-gray-600"><Users className="w-5 h-5 mr-2" /> Group Size</span>
                  <span className="font-semibold text-gray-900">Up to 12</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100/70">
                  <span className="flex items-center text-gray-600"><TrendingUp className="w-5 h-5 mr-2" /> Availability</span>
                  <span className="font-semibold text-emerald-600">In Stock</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> Travel Date
                  </label>
                  <input 
                    type="date" 
                    value={travelDate} 
                    onChange={e => setTravelDate(e.target.value)} 
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition bg-white/70 backdrop-blur-sm"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Users className="w-4 h-4" /> Travelers
                  </label>
                  <select 
                    value={passengers} 
                    onChange={e => setPassengers(Number(e.target.value))} 
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition bg-white/70 backdrop-blur-sm"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Traveler' : 'Travelers'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <Link 
                to={user ? `/checkout?packageId=${pkg.id}&date=${travelDate}&passengers=${passengers}` : '/login'} 
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition shadow-lg shadow-blue-500/30 flex items-center justify-center mb-4"
              >
                <PlaneTakeoff className="w-5 h-5 mr-2" /> {user ? 'Book Now' : 'Login to Book'}
              </Link>
              
              <button 
                onClick={handleAddToWishlist}
                disabled={inWishlist}
                className={`w-full py-3.5 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
                  inWishlist 
                    ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed' 
                    : 'bg-gray-100/80 backdrop-blur-sm text-gray-800 hover:bg-gray-200/80 border border-gray-200/50'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-emerald-600 text-emerald-600' : ''}`} /> 
                {inWishlist ? 'Added to Wishlist' : 'Add to Wishlist'}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;