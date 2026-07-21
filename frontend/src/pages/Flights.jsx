import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plane, Search, Clock, Calendar, CheckCircle, X, Users, CreditCard, ArrowRight, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import { loadScript } from '../utils/razorpay';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (origin) query.append('origin', origin);
      if (destination) query.append('destination', destination);
      
      const res = await api.get(`/flights?${query.toString()}`);
      setFlights(res.data.data ? res.data.data : res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchFlights();
  };

  const handleBookFlight = (flight) => {
    if (!user) {
      toast.error('Please login to book flights');
      navigate('/login');
      return;
    }
    setSelectedFlight(flight);
    setShowBookingModal(true);
  };

  const handleAddToCart = (flight) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    addToCart({
      itemType: 'flight',
      itemId: flight.id,
      quantity: passengers,
      price: flight.price
    });
  };

  const handleConfirmBooking = async () => {
    const totalAmount = passengers * (selectedFlight?.price || 0);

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
        description: `Flight Booking - ${selectedFlight?.airline}`,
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
          color: '#3b82f6'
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
        flightId: selectedFlight?.id,
        totalAmount,
        status: 'confirmed',
        paymentId: paymentId,
        paymentMethod: paymentMethod
      });
      toast.success('Flight booked successfully!');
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

  // Airline logo mapping (fallback to a generic icon)
  const getAirlineLogo = (airline) => {
    const logos = {
      'IndiGo': 'https://1000logos.net/wp-content/uploads/2018/09/IndiGo-Logo-500x281.png',
      'Air India': 'https://1000logos.net/wp-content/uploads/2018/09/Air-India-Logo-500x313.png',
      'SpiceJet': 'https://1000logos.net/wp-content/uploads/2018/09/SpiceJet-Logo-500x250.png',
      'Vistara': 'https://1000logos.net/wp-content/uploads/2018/09/Vistara-Logo-500x281.png',
      'GoAir': 'https://1000logos.net/wp-content/uploads/2018/09/GoAir-Logo-500x281.png',
    };
    return logos[airline] || `https://ui-avatars.com/api/?name=${airline}&background=3b82f6&color=fff&size=64`;
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-0">
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1600" 
            alt="Flight background" 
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
              ✈️ Fly with us
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              Find Your <span className="text-blue-400">Next Flight</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Search and book flights easily at the best prices.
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
                <Plane className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
              />
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Plane className="h-5 w-5 text-gray-400 transform rotate-90" />
              </div>
              <input
                type="text"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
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
                className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
              />
            </div>
            
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center min-w-[120px] shadow-md"
            >
              <Search className="w-5 h-5 mr-2" />
              Search
            </motion.button>
          </form>
        </motion.div>

        {/* Flight List */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Plane className="w-6 h-6 text-blue-600 animate-pulse" />
              </div>
            </div>
          </div>
        ) : flights.length > 0 ? (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {flights.map((flight, index) => (
              <motion.div 
                variants={fadeInUp}
                key={flight.id} 
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100/50 hover:border-blue-200/50 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
              >
                {/* Animated gradient border on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/0 via-blue-50/30 to-purple-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="flex items-center gap-6 flex-1 w-full relative z-10">
                  {/* Airline Logo */}
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-md group-hover:shadow-lg transition">
                    <img 
                      src={getAirlineLogo(flight.airline)} 
                      alt={flight.airline}
                      className="w-12 h-12 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const parent = e.target.parentNode;
                        const fallback = document.createElement('div');
                        fallback.className = 'w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full';
                        fallback.innerHTML = `<span class="text-blue-600 font-bold text-lg">${flight.airline.charAt(0)}</span>`;
                        parent.appendChild(fallback);
                      }}
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-wrap justify-between items-center">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition">{flight.airline}</h3>
                      <p className="text-sm text-gray-500">Flight No: {flight.flightNumber}</p>
                    </div>
                    
                    <div className="text-center flex-1 mx-4 min-w-[140px]">
                      <div className="flex items-center justify-center gap-3 text-sm font-medium text-gray-600">
                        <span className="font-bold">{flight.origin}</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-gray-300 via-blue-400 to-gray-300 relative max-w-[60px]">
                          <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-500 w-4 h-4" />
                        </div>
                        <span className="font-bold">{flight.destination}</span>
                      </div>
                      <div className="mt-2 text-sm text-gray-500 flex justify-center items-center gap-4">
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-200/50 pt-4 md:pt-0 md:pl-6 relative z-10">
                  <p className="text-2xl font-bold text-blue-600 mb-1">₹{flight.price}</p>
                  <p className="text-sm text-emerald-600 mb-4 flex items-center"><CheckCircle className="w-4 h-4 mr-1"/> {flight.seatsAvailable} seats left</p>
                  <div className="flex gap-2">
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToCart(flight)}
                      className="flex-1 md:flex-none bg-white border-2 border-blue-600 text-blue-600 px-4 py-3 rounded-xl font-semibold hover:bg-blue-50 transition flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBookFlight(flight)}
                      className="flex-1 md:flex-none bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition shadow-md"
                    >
                      Book Now
                    </motion.button>
                  </div>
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
            <Plane className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No flights found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </motion.div>
        )}

        {/* Booking Modal */}
        {showBookingModal && selectedFlight && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/30"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                  Book Flight
                </h3>
                <motion.button 
                  whileHover={{ rotate: 90 }}
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-5 mb-6 border border-blue-100">
                <div className="flex items-center gap-4">
                  <img 
                    src={getAirlineLogo(selectedFlight.airline)} 
                    alt={selectedFlight.airline}
                    className="w-12 h-12 object-contain"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{selectedFlight.airline}</h4>
                    <p className="text-sm text-gray-600">{selectedFlight.flightNumber}</p>
                  </div>
                </div>
                <div className="flex justify-between mt-3 text-sm font-medium">
                  <span className="bg-white px-3 py-1 rounded-full shadow-sm">{selectedFlight.origin}</span>
                  <ArrowRight className="w-4 h-4 text-blue-500 self-center" />
                  <span className="bg-white px-3 py-1 rounded-full shadow-sm">{selectedFlight.destination}</span>
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>Depart: {new Date(selectedFlight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  <span>Arrive: {new Date(selectedFlight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    Number of Passengers
                  </label>
                  <input 
                    type="number"
                    min="1"
                    max={selectedFlight.seatsAvailable}
                    value={passengers}
                    onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                  />
                </div>

                <div className="flex justify-between items-center py-3 border-t border-gray-100">
                  <span className="text-gray-600">Price per passenger</span>
                  <span className="font-semibold">₹{selectedFlight.price}</span>
                </div>

                <div className="flex justify-between items-center py-3 border-t border-gray-200 bg-blue-50/50 rounded-xl px-4 -mx-1">
                  <span className="text-lg font-bold text-gray-900">Total Amount</span>
                  <span className="text-2xl font-bold text-blue-600">₹{passengers * selectedFlight.price}</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConfirmBooking}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition shadow-lg"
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

export default Flights;