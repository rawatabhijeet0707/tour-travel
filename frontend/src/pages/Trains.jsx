import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Train, Search, Clock, Calendar, CheckCircle, X, Users, CreditCard, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { loadScript } from '../utils/razorpay';

const Trains = () => {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (origin) query.append('origin', origin);
      if (destination) query.append('destination', destination);
      
      const res = await api.get(`/trains?${query.toString()}`);
      setTrains(res.data.data ? res.data.data : res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTrains();
  };

  const handleBookTrain = (train) => {
    if (!user) {
      toast.error('Please login to book trains');
      navigate('/login');
      return;
    }
    setSelectedTrain(train);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = async () => {
    const totalAmount = passengers * (selectedTrain?.price || 0);

    const scriptLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    
    if (!scriptLoaded) {
      toast.error('Failed to load payment gateway');
      return;
    }

    try {
      const orderResponse = await api.post('/payments/razorpay/create-order', {
        amount: totalAmount * 100,
        currency: 'INR'
      });
      
      const order = orderResponse.data;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_YOUR_KEY_HERE',
        amount: order.amount,
        currency: order.currency,
        name: 'Travgo',
        description: `Train Booking - ${selectedTrain?.trainName}`,
        order_id: order.id,
        handler: async (response) => {
          await createBooking(totalAmount, 'razorpay', response.razorpay_payment_id);
        },
        prefill: {
          name: `${user.firstName} ${user.lastName}` || user.name,
          email: user.email,
          contact: user.phone || ''
        },
        theme: {
          color: '#10b981'
        },
        modal: {
          ondismiss: function() {
            toast.info('Payment cancelled. Booking not confirmed.');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment error:', error);
      if (error.response?.data?.error === 'INVALID_CREDENTIALS') {
        toast.error('Payment gateway not configured');
      } else {
        toast.error('Payment initialization failed');
      }
    }
  };

  const createBooking = async (totalAmount, paymentMethod, paymentId) => {
    try {
      await api.post('/bookings', {
        trainId: selectedTrain?.id,
        totalAmount,
        status: 'confirmed',
        paymentId: paymentId,
        paymentMethod: paymentMethod
      });
      toast.success('Train booked successfully!');
      setShowBookingModal(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to create booking');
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

  // Fallback for train image (using emoji or generated icon)
  const getTrainLogo = (trainName) => {
    // Use ui-avatars to generate initials
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(trainName)}&background=10b981&color=fff&size=64&font-size=0.5`;
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-0">
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1600" 
            alt="Train journey" 
            className="w-full h-full object-cover"
            onError={(e) => e.target.style.display = 'none'}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-semibold mb-4 border border-white/30">
              🚆 Travel by rail
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              Find Your <span className="text-green-400">Train</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Search and book train tickets easily at the best prices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* Search Bar - Glassmorphism */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/30 mb-12"
        >
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Train className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
              />
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Train className="h-5 w-5 text-gray-400 transform rotate-180" />
              </div>
              <input
                type="text"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
              />
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
              />
            </div>
            
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center min-w-[120px] shadow-md"
            >
              <Search className="w-5 h-5 mr-2" />
              Search
            </motion.button>
          </form>
        </motion.div>

        {/* Train List */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Train className="w-6 h-6 text-green-600 animate-pulse" />
              </div>
            </div>
          </div>
        ) : trains.length > 0 ? (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {trains.map((train, index) => (
              <motion.div 
                variants={fadeInUp}
                key={train.id} 
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100/50 hover:border-green-200/50 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
              >
                {/* Animated gradient border on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-50/0 via-green-50/30 to-emerald-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="flex items-center gap-6 flex-1 w-full relative z-10">
                  {/* Train Logo / Icon */}
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center shrink-0 shadow-md group-hover:shadow-lg transition">
                    <img 
                      src={getTrainLogo(train.trainName)} 
                      alt={train.trainName}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const parent = e.target.parentNode;
                        const fallback = document.createElement('div');
                        fallback.className = 'w-12 h-12 flex items-center justify-center bg-green-100 rounded-full';
                        fallback.innerHTML = `<span class="text-green-600 font-bold text-lg">${train.trainName.charAt(0)}</span>`;
                        parent.appendChild(fallback);
                      }}
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-wrap justify-between items-center">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition">{train.trainName}</h3>
                      <p className="text-sm text-gray-500">Train No: {train.trainNumber}</p>
                      <p className="text-xs text-gray-400 mt-1 bg-green-50 inline-block px-2 py-0.5 rounded-full">{train.trainType?.toUpperCase() || 'EXPRESS'}</p>
                    </div>
                    
                    <div className="text-center flex-1 mx-4 min-w-[140px]">
                      <div className="flex items-center justify-center gap-3 text-sm font-medium text-gray-600">
                        <span className="font-bold">{train.origin}</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-gray-300 via-green-400 to-gray-300 relative max-w-[60px]">
                          <Train className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-500 w-4 h-4" />
                        </div>
                        <span className="font-bold">{train.destination}</span>
                      </div>
                      <div className="mt-2 text-sm text-gray-500 flex justify-center items-center gap-4">
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {new Date(train.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {new Date(train.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{train.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-200/50 pt-4 md:pt-0 md:pl-6 relative z-10">
                  <p className="text-2xl font-bold text-green-600 mb-1">₹{train.price}</p>
                  <p className="text-sm text-emerald-600 mb-2 flex items-center"><CheckCircle className="w-4 h-4 mr-1"/> {train.seatsAvailable} seats left</p>
                  <p className="text-xs text-gray-500 mb-4">{train.classesAvailable}</p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBookTrain(train)}
                    className="w-full md:w-auto bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition shadow-md"
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg"
          >
            <Train className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No trains found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </motion.div>
        )}

        {/* Booking Modal */}
        {showBookingModal && selectedTrain && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/30"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-green-600" />
                  Book Train
                </h3>
                <motion.button 
                  whileHover={{ rotate: 90 }}
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 mb-6 border border-green-100">
                <div className="flex items-center gap-4">
                  <img 
                    src={getTrainLogo(selectedTrain.trainName)} 
                    alt={selectedTrain.trainName}
                    className="w-12 h-12 rounded-full object-cover"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{selectedTrain.trainName}</h4>
                    <p className="text-sm text-gray-600">{selectedTrain.trainNumber}</p>
                  </div>
                </div>
                <div className="flex justify-between mt-3 text-sm font-medium">
                  <span className="bg-white px-3 py-1 rounded-full shadow-sm">{selectedTrain.origin}</span>
                  <ArrowRight className="w-4 h-4 text-green-500 self-center" />
                  <span className="bg-white px-3 py-1 rounded-full shadow-sm">{selectedTrain.destination}</span>
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>Depart: {new Date(selectedTrain.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  <span>Arrive: {new Date(selectedTrain.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <Users className="w-4 h-4 text-green-600" />
                    Number of Passengers
                  </label>
                  <input 
                    type="number"
                    min="1"
                    max={selectedTrain.seatsAvailable}
                    value={passengers}
                    onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                  />
                </div>

                <div className="flex justify-between items-center py-3 border-t border-gray-100">
                  <span className="text-gray-600">Price per passenger</span>
                  <span className="font-semibold">₹{selectedTrain.price}</span>
                </div>

                <div className="flex justify-between items-center py-3 border-t border-gray-200 bg-green-50/50 rounded-xl px-4 -mx-1">
                  <span className="text-lg font-bold text-gray-900">Total Amount</span>
                  <span className="text-2xl font-bold text-green-600">₹{passengers * selectedTrain.price}</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConfirmBooking}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition shadow-lg"
              >
                Proceed to Payment
              </motion.button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Trains;