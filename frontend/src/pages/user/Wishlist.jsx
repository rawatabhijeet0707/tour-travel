import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Heart, LogOut, ChevronRight, Trash2, LayoutDashboard, Clock, Sparkles, MapPin, Calendar, Star, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await api.get('/wishlist');
      let wishlistData = res.data.data || [];
      
      // Fetch package details for items where package data is missing
      const wishlistWithDetails = await Promise.all(wishlistData.map(async (item) => {
        if (!item.package || !item.package.title) {
          try {
            const packageRes = await api.get(`/packages/${item.packageId}`);
            return {
              ...item,
              package: packageRes.data
            };
          } catch (e) {
            console.error('Failed to fetch package details:', e);
            return item;
          }
        }
        return item;
      }));
      
      setWishlist(wishlistWithDetails);
    } catch (err) {
      console.error('Wishlist fetch error:', err);
      toast.error('Failed to fetch wishlist');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (packageId) => {
    try {
      await api.delete(`/wishlist/${packageId}`);
      toast.success('Removed from wishlist');
      fetchWishlist();
    } catch (err) {
      toast.error('Failed to remove');
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // Get image URL with fallback
  const getImageUrl = (image) => {
    if (!image) return 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800';
    if (image.startsWith('http')) return image;
    return `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${image}`;
  };

  // Fallback image handler
  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800';
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: 'easeOut' } 
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading wishlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col md:flex-row gap-8"
        >
          
          {/* Sidebar */}
          <motion.div variants={itemVariants} className="w-full md:w-1/4">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-xl sticky top-24">
              <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-gray-200/50">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {getInitials(user?.name || 'User')}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{user?.name || 'User'}</h3>
                  <p className="text-sm text-gray-500">{user?.email || ''}</p>
                </div>
              </div>
              
              <nav className="space-y-2">
                <Link to="/dashboard" className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition group">
                  <span className="flex items-center"><LayoutDashboard className="w-5 h-5 mr-3 group-hover:text-blue-500" /> Dashboard</span>
                </Link>
                <Link to="/bookings" className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition group">
                  <span className="flex items-center"><Clock className="w-5 h-5 mr-3 group-hover:text-blue-500" /> Bookings</span>
                </Link>
                <Link to="/wishlist" className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium border border-blue-100/50 shadow-sm">
                  <span className="flex items-center"><Heart className="w-5 h-5 mr-3 text-blue-500" /> Wishlist</span>
                  <ChevronRight className="w-4 h-4 text-blue-500" />
                </Link>
                <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="w-full flex items-center justify-between px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition mt-8 border border-red-100/50 hover:border-red-200 group">
                  <span className="flex items-center"><LogOut className="w-5 h-5 mr-3 group-hover:text-red-700" /> Sign Out</span>
                </button>
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={containerVariants} className="w-full md:w-3/4">
            
            {/* Header */}
            <motion.div variants={itemVariants} className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-8 h-8 text-blue-500" />
                Your Wishlist
              </h1>
              <p className="text-gray-500 text-sm mt-1">Save your favorite packages for later</p>
            </motion.div>

            {/* Wishlist Items */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
              {wishlist.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 text-gray-400 flex flex-col items-center"
                >
                  <Heart className="w-20 h-20 text-gray-200 mb-4" />
                  <p className="text-lg font-medium">Your wishlist is currently empty.</p>
                  <p className="text-sm mt-2">Start exploring and save your favorite packages!</p>
                  <Link 
                    to="/packages" 
                    className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 flex items-center gap-2"
                  >
                    Explore Packages <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <AnimatePresence>
                    {wishlist.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 relative group"
                      >
                        <button
                          onClick={() => removeFromWishlist(item.packageId)}
                          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm text-red-500 hover:bg-red-50 rounded-full shadow-md z-10 transition-all duration-300 hover:scale-110"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        
                        {item.package?.image && (
                          <div className="h-48 overflow-hidden">
                            <img 
                              src={getImageUrl(item.package.image)} 
                              alt={item.package.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              onError={handleImageError}
                            />
                          </div>
                        )}
                        
                        <div className="p-5">
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <h3 className="font-bold text-gray-900 text-lg line-clamp-2">{item.package?.title || 'N/A'}</h3>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                            <MapPin className="w-4 h-4" />
                            <span>{item.package?.destination || 'Various'}</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                            <Calendar className="w-4 h-4" />
                            <span>{item.package?.duration || 'Flexible'} days</span>
                          </div>
                          
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div>
                              <p className="text-2xl font-bold text-blue-600">₹{item.package?.price?.toLocaleString()}</p>
                              <p className="text-xs text-gray-400">per person</p>
                            </div>
                            <Link
                              to={`/packages/${item.packageId}`}
                              className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 transition shadow-md shadow-blue-500/20 flex items-center gap-2"
                            >
                              View Details <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
export default Wishlist;