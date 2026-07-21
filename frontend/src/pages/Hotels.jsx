import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { MapPin, Star, Wifi, Coffee, Wind, Droplets, Calendar, Users, ArrowRight, CreditCard, X, Bed, Bath, Tv, Utensils, Sparkles, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import { loadScript } from '../utils/razorpay';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/hotels').then(res => {
      setHotels(res.data.data || []);
      setLoading(false);
    }).catch(console.error);
  }, []);

  const handleViewRooms = async (hotel) => {
    setSelectedHotel(hotel);
    try {
      const res = await api.get(`/hotels/${hotel.id}/rooms`);
      setRooms(res.data.data || []);
    } catch (error) {
      toast.error('Failed to load rooms');
    }
  };

  const handleBookRoom = (room) => {
    if (!user) {
      toast.error('Please login to book a room');
      navigate('/login');
      return;
    }
    setSelectedRoom(room);
    setShowBookingModal(true);
  };

  const handleAddToCart = (room) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    if (!checkIn || !checkOut) {
      toast.error('Please select check-in and check-out dates');
      return;
    }

    addToCart({
      itemType: 'hotel',
      itemId: room.id,
      quantity: 1,
      price: room.pricePerNight,
      checkInDate: checkIn,
      checkOutDate: checkOut
    });
  };

  const handleConfirmBooking = async () => {
    if (!checkIn || !checkOut) {
      toast.error('Please select check-in and check-out dates');
      return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    
    if (nights <= 0) {
      toast.error('Check-out date must be after check-in date');
      return;
    }

    const totalAmount = nights * (selectedRoom?.pricePerNight || 0);

    const scriptLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    
    if (!scriptLoaded) {
      toast.error('Failed to load payment gateway. Please check your internet connection.');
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
        description: `Hotel Booking - ${selectedHotel?.name}`,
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
        toast.error('Payment gateway not configured. Please contact administrator.');
      } else {
        toast.error('Payment initialization failed. Please try again.');
      }
    }
  };

  const createBooking = async (totalAmount, paymentMethod, paymentId) => {
    try {
      await api.post('/bookings', {
        hotelId: selectedHotel?.id,
        hotelRoomId: selectedRoom?.id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        totalAmount,
        status: 'confirmed',
        paymentId: paymentId,
        paymentMethod: paymentMethod
      });
      toast.success('Room booked successfully!');
      setShowBookingModal(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to create booking after payment. Please contact support.');
    }
  };

  const calculateTotal = () => {
    if (!checkIn || !checkOut || !selectedRoom) return 0;
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    return nights * selectedRoom.pricePerNight;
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
    e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800';
  };

  // Get hotel image with fallback
  const getHotelImage = (hotel) => {
    if (hotel.image && hotel.image.startsWith('http')) return hotel.image;
    if (hotel.image) return `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${hotel.image}`;
    return 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800';
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-0">
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1600" 
            alt="Luxury hotel" 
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
              🏨 Stay in luxury
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              Discover <span className="text-blue-400">Luxury Stays</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Discover the finest accommodations for your ultimate comfort and relaxation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* Hotels Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Bed className="w-6 h-6 text-blue-600 animate-pulse" />
              </div>
            </div>
          </div>
        ) : hotels.length > 0 ? (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {hotels.map((hotel, index) => (
              <motion.div 
                key={hotel.id}
                variants={fadeInUp}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100/50 hover:border-blue-200/50 flex flex-col relative"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={getHotelImage(hotel)} 
                    alt={hotel.name || 'Hotel'} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-bold flex items-center shadow-lg">
                    <Star className="w-4 h-4 text-yellow-500 mr-1 fill-yellow-500" /> 
                    {hotel.rating || 4.5}
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition">{hotel.name || 'Grand Resort & Spa'}</h3>
                  <p className="text-gray-500 text-sm flex items-center mb-3">
                    <MapPin className="w-4 h-4 mr-1 text-blue-500" /> 
                    {hotel.address || 'Central City'}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1"><Wifi className="w-3 h-3" /> Free WiFi</span>
                    <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1"><Coffee className="w-3 h-3" /> Breakfast</span>
                    <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1"><Wind className="w-3 h-3" /> A/C</span>
                    <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1"><Droplets className="w-3 h-3" /> Pool</span>
                  </div>
                  
                  <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-auto">
                    <div>
                      <p className="text-xs text-gray-500">Starting from</p>
                      <p className="text-lg font-bold text-blue-600">₹{hotel.pricePerNight || 1999} <span className="text-sm font-normal text-gray-500">/night</span></p>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleViewRooms(hotel)}
                      className="bg-gradient-to-r from-gray-900 to-gray-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:shadow-lg transition flex items-center shadow-md"
                    >
                      View Rooms <ArrowRight className="w-4 h-4 ml-2" />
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
            <Bed className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No hotels available</h3>
            <p className="text-gray-500">Please check back later</p>
          </motion.div>
        )}

        {/* Rooms Section (slide-in) */}
        {selectedHotel && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/30"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Bed className="w-7 h-7 text-blue-600" />
                  Rooms at {selectedHotel.name}
                </h2>
                <p className="text-gray-500 text-sm mt-1">Select a room to book</p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedHotel(null)}
                className="text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
            
            {rooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room, index) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 p-6 group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition">{room.roomType || 'Deluxe Room'}</h3>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Users className="w-4 h-4 mr-1" />
                        <span>{room.capacity || 2}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      <span className="bg-gray-50 px-2 py-0.5 rounded text-xs text-gray-600"><Bed className="w-3 h-3 inline mr-1" /> King</span>
                      <span className="bg-gray-50 px-2 py-0.5 rounded text-xs text-gray-600"><Bath className="w-3 h-3 inline mr-1" /> Ensuite</span>
                      <span className="bg-gray-50 px-2 py-0.5 rounded text-xs text-gray-600"><Tv className="w-3 h-3 inline mr-1" /> Smart TV</span>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-500">Price per night</p>
                        <p className="text-2xl font-bold text-blue-600">₹{room.pricePerNight || 999}</p>
                      </div>
                      <div className="flex gap-2">
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleAddToCart(room)}
                          className="bg-white border-2 border-blue-600 text-blue-600 px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-50 transition flex items-center gap-2"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Add to Cart
                        </motion.button>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleBookRoom(room)}
                          className="bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md hover:shadow-lg"
                        >
                          Book Now
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">No rooms available for this hotel.</div>
            )}
          </motion.div>
        )}

        {/* Booking Modal */}
        {showBookingModal && selectedRoom && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-white/30"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                  Book Room
                </h2>
                <motion.button 
                  whileHover={{ rotate: 90 }}
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 mb-6 border border-blue-100">
                <div className="flex items-center gap-3 mb-3">
                  <Bed className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-bold text-gray-900">{selectedHotel?.name}</h4>
                    <p className="text-sm text-gray-600">{selectedRoom?.roomType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{selectedRoom?.capacity || 2} guests</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      min={checkIn || new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Users className="w-4 h-4" /> Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  >
                    {[1,2,3,4].map(n => (
                      <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total Amount:</span>
                    <span className="text-2xl text-blue-600">₹{calculateTotal()}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">* Includes taxes and fees</p>
                </div>
                
                <div className="flex gap-4 pt-2">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirmBooking}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:shadow-xl transition shadow-md"
                  >
                    Confirm Booking
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-200 transition"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;