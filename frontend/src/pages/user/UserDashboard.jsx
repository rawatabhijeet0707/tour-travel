import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Settings, Heart, Clock, LogOut, ChevronRight, Edit2, Save, 
  X, Download, XCircle, Calendar, CheckCircle, Home, Briefcase, 
  UserCircle, Award, TrendingUp, Shield, CreditCard, Plane, Train, Car, Hotel,
  LayoutDashboard, Menu, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { generateTicketPDF } from '../../utils/generateTicketPDF';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '' });

  useEffect(() => {
    fetchBookings();
    if (user) {
      setFormData({
        firstName: user.name?.split(' ')[0] || '',
        lastName: user.name?.split(' ').slice(1).join(' ') || '',
        email: user.email || '',
        phone: user.phone || ''
      });
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      setBookings(res.data.data || []);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/profile', formData);
      toast.success('Profile updated successfully');
      setEditing(false);
      window.location.reload();
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      return;
    }
    try {
      await api.post(`/bookings/${bookingId}/cancel`);
      toast.success('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const handleDownloadTicket = (booking) => {
    try {
      generateTicketPDF(booking, user);
      toast.success('Ticket downloaded successfully');
    } catch (error) {
      toast.error('Failed to download ticket');
    }
  };

  const categorizeBookings = (bookings) => {
    const now = new Date();
    const upcoming = [];
    const past = [];

    bookings.forEach(booking => {
      let tripDate = null;
      
      if (booking.checkInDate) {
        tripDate = new Date(booking.checkInDate);
      } else if (booking.Flight?.departureTime) {
        tripDate = new Date(booking.Flight.departureTime);
      } else if (booking.Train?.departureTime) {
        tripDate = new Date(booking.Train.departureTime);
      } else if (booking.Cab?.pickupTime) {
        tripDate = new Date(booking.Cab.pickupTime);
      } else if (booking.bookingDate) {
        tripDate = new Date(booking.bookingDate);
      }

      if (tripDate && tripDate >= now && booking.status !== 'cancelled') {
        upcoming.push(booking);
      } else {
        past.push(booking);
      }
    });

    return { upcoming, past };
  };

  const { upcoming, past } = categorizeBookings(bookings);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getBookingIcon = (booking) => {
    if (booking.Hotel) return Hotel;
    if (booking.Flight) return Plane;
    if (booking.Train) return Train;
    if (booking.Cab) return Car;
    if (booking.Package) return Briefcase;
    return Calendar;
  };

  const getBookingTitle = (booking) => {
    if (booking.Hotel) return booking.Hotel.name || 'Hotel Booking';
    if (booking.Flight) return `${booking.Flight.airline} (${booking.Flight.flightNumber})`;
    if (booking.Train) return `${booking.Train.trainName} (${booking.Train.trainNumber})`;
    if (booking.Cab) return `${booking.Cab.cabType} - ${booking.Cab.vehicleModel}`;
    if (booking.Package) return booking.Package.title || 'Tour Package';
    return `Booking #${booking.id}`;
  };

  const getBookingPrice = (booking) => {
    if (booking.totalAmount) return booking.totalAmount;
    if (booking.Package) return booking.Package.price;
    if (booking.Hotel) return booking.Hotel.price;
    if (booking.Flight) return booking.Flight.price;
    if (booking.Train) return booking.Train.price;
    if (booking.Cab) return booking.Cab.price;
    return 0;
  };

  const getBookingType = (booking) => {
    if (booking.Hotel) return 'Hotel';
    if (booking.Flight) return 'Flight';
    if (booking.Train) return 'Train';
    if (booking.Cab) return 'Cab';
    if (booking.Package) return 'Package';
    return 'Booking';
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

  const card3D = {
    rest: { 
      scale: 1, 
      rotateX: 0, 
      rotateY: 0,
      boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
    },
    hover: { 
      scale: 1.02,
      rotateX: 2,
      rotateY: 2,
      boxShadow: '0 30px 60px rgba(59, 130, 246, 0.15)',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    }
  };

  const sidebarCard3D = {
    rest: { boxShadow: '0 10px 30px rgba(0,0,0,0.08)' },
    hover: { 
      boxShadow: '0 20px 50px rgba(59, 130, 246, 0.15)',
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-16 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md border border-gray-100">
          <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">Please login to view your dashboard</p>
          <Link to="/login" className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-md">
            Login
          </Link>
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
          
          {/* Sidebar - 3D Card with glass effect */}
          <motion.div 
            variants={itemVariants} 
            className="w-full md:w-1/4"
            whileHover="hover"
            initial="rest"
            animate="rest"
          >
            <motion.div 
              variants={sidebarCard3D}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-xl sticky top-24"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-gray-200/50">
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {getInitials(user.name)}
                </motion.div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
              
              <nav className="space-y-2">
                <Link to="/dashboard" className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium border border-blue-100/50 shadow-sm hover:shadow-md transition">
                  <span className="flex items-center"><LayoutDashboard className="w-5 h-5 mr-3 text-blue-500" /> Dashboard</span>
                  <ChevronRight className="w-4 h-4 text-blue-500" />
                </Link>
                <Link to="/bookings" className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition group">
                  <span className="flex items-center"><Clock className="w-5 h-5 mr-3 group-hover:text-blue-500" /> Bookings</span>
                </Link>
                <Link to="/wishlist" className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition group">
                  <span className="flex items-center"><Heart className="w-5 h-5 mr-3 group-hover:text-blue-500" /> Wishlist</span>
                </Link>
                <button onClick={handleLogout} className="w-full flex items-center justify-between px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition mt-8 border border-red-100/50 hover:border-red-200 group">
                  <span className="flex items-center"><LogOut className="w-5 h-5 mr-3 group-hover:text-red-700" /> Sign Out</span>
                </button>
              </nav>
            </motion.div>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={containerVariants} className="w-full md:w-3/4 space-y-8">
            
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-8 h-8 text-blue-500" />
                  Welcome back, {user.name?.split(' ')[0]}!
                </h1>
                <p className="text-gray-500 text-sm mt-1">Manage your bookings and profile</p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setEditing(!editing)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg transition shadow-md"
              >
                {editing ? <X className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                <span>{editing ? 'Cancel' : 'Edit Profile'}</span>
              </motion.button>
            </motion.div>

            {/* Edit Profile */}
            <AnimatePresence>
              {editing && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, y: -20 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <UserCircle className="w-6 h-6 text-blue-500" />
                      Edit Profile
                    </h2>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                          <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                          <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        />
                      </div>
                      <div className="flex flex-wrap gap-4">
                        <motion.button 
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          type="submit" 
                          className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-md"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save Changes</span>
                        </motion.button>
                        <button type="button" onClick={() => setEditing(false)} className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl hover:bg-gray-200 transition">
                          <X className="w-4 h-4" />
                          <span>Cancel</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stats Cards - 3D */}
            <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <motion.div 
                variants={itemVariants}
                whileHover={{ scale: 1.03, rotateX: 2, rotateY: 2 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-100 text-center transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <Calendar className="w-7 h-7" />
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-1">{upcoming.length}</h4>
                <p className="text-sm text-gray-500">Upcoming Trips</p>
              </motion.div>
              <motion.div 
                variants={itemVariants}
                whileHover={{ scale: 1.03, rotateX: 2, rotateY: -2 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-100 text-center transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-1">{past.filter(b => b.status !== 'cancelled').length}</h4>
                <p className="text-sm text-gray-500">Completed Trips</p>
              </motion.div>
              <motion.div 
                variants={itemVariants}
                whileHover={{ scale: 1.03, rotateX: -2, rotateY: 2 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-100 text-center transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <Award className="w-7 h-7" />
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-1">{bookings.length}</h4>
                <p className="text-sm text-gray-500">Total Bookings</p>
              </motion.div>
            </motion.div>

            {/* Upcoming Trips */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                  Upcoming Trips
                </h2>
                <span className="text-sm text-gray-400">{upcoming.length} trips</span>
              </div>
              {loading ? (
                <div className="text-center py-12 text-gray-400">Loading bookings...</div>
              ) : upcoming.length > 0 ? (
                <div className="space-y-4">
                  {upcoming.slice(0, 3).map((booking) => {
                    const BookingIcon = getBookingIcon(booking);
                    return (
                      <motion.div 
                        key={booking.id} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                        className="bg-gray-50/80 backdrop-blur-sm border border-gray-100/70 rounded-xl p-4 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                              <BookingIcon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{getBookingTitle(booking)}</h4>
                              <p className="text-sm text-gray-500">{getBookingType(booking)}</p>
                              <p className="text-xs text-gray-400 mt-1">
                                {booking.checkInDate && booking.checkOutDate ? 
                                  `${new Date(booking.checkInDate).toLocaleDateString()} - ${new Date(booking.checkOutDate).toLocaleDateString()}` :
                                  booking.Flight?.departureTime ? new Date(booking.Flight.departureTime).toLocaleString() :
                                  booking.Train?.departureTime ? new Date(booking.Train.departureTime).toLocaleString() :
                                  booking.Cab?.pickupTime ? new Date(booking.Cab.pickupTime).toLocaleString() :
                                  new Date(booking.bookingDate).toLocaleDateString()
                                }
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {booking.status || 'Pending'}
                            </span>
                            <p className="text-lg font-bold text-blue-600 mt-1">₹{booking.totalAmount ? booking.totalAmount.toLocaleString() : '0'}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-200/50">
                          {booking.status === 'confirmed' && (booking.Hotel || booking.Flight || booking.Train) && (
                            <button
                              onClick={() => handleDownloadTicket(booking)}
                              className="flex items-center space-x-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium transition"
                            >
                              <Download className="w-4 h-4" />
                              <span>Download Ticket</span>
                            </button>
                          )}
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="flex items-center space-x-1.5 text-red-500 hover:text-red-600 text-sm font-medium ml-auto transition"
                          >
                            <XCircle className="w-4 h-4" />
                            <span>Cancel Booking</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  You have no upcoming trips.
                </div>
              )}
            </motion.div>

            {/* Past Trips */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" />
                  Past Trips
                </h2>
                <span className="text-sm text-gray-400">{past.length} trips</span>
              </div>
              {loading ? (
                <div className="text-center py-12 text-gray-400">Loading bookings...</div>
              ) : past.length > 0 ? (
                <div className="space-y-4">
                  {past.slice(0, 3).map((booking) => {
                    const BookingIcon = getBookingIcon(booking);
                    return (
                      <motion.div 
                        key={booking.id} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                        className="bg-gray-50/80 backdrop-blur-sm border border-gray-100/70 rounded-xl p-4 hover:shadow-lg transition-all duration-300 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-gray-100 text-gray-500 rounded-xl">
                            <BookingIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{getBookingTitle(booking)}</h4>
                            <p className="text-sm text-gray-500">{getBookingType(booking)}</p>
                            <p className="text-xs text-gray-400">
                              {booking.checkInDate && booking.checkOutDate ? 
                                `${new Date(booking.checkInDate).toLocaleDateString()} - ${new Date(booking.checkOutDate).toLocaleDateString()}` :
                                new Date(booking.bookingDate).toLocaleDateString()
                              }
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            booking.status === 'completed' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {booking.status || 'Pending'}
                          </span>
                          <p className="text-sm font-semibold text-gray-900">₹{getBookingPrice(booking).toLocaleString()}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  You have no past trips.
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserDashboard;