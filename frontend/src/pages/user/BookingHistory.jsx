import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Clock, LogOut, ChevronRight, Calendar, MapPin, CreditCard, Heart, Building, Plane, Train, Car } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      console.log('Bookings response:', res.data);
      setBookings(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
        
        <div className="w-full md:w-1/4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <nav className="space-y-2">
              <Link to="/dashboard" className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition">
                <span className="flex items-center"><User className="w-5 h-5 mr-3" /> Dashboard</span>
              </Link>
              <Link to="/bookings" className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-600 rounded-xl font-medium">
                <span className="flex items-center"><Clock className="w-5 h-5 mr-3" /> Bookings</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/wishlist" className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition">
                <span className="flex items-center"><Heart className="w-5 h-5 mr-3" /> Wishlist</span>
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center justify-between px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition mt-8 border border-red-100">
                <span className="flex items-center"><LogOut className="w-5 h-5 mr-3" /> Sign Out</span>
              </button>
            </nav>
          </div>
        </div>

        <div className="w-full md:w-3/4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Booking History</h1>
            
            {bookings.length === 0 ? (
              <div className="text-center py-20 text-gray-500 flex flex-col items-center">
                <Clock className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-lg">You haven't made any bookings yet.</p>
                <Link to="/packages" className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700 transition">Explore Packages</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          {booking.Hotel && <Building className="w-5 h-5 text-blue-600 mr-2" />}
                          {booking.Package && <MapPin className="w-5 h-5 text-green-600 mr-2" />}
                          {booking.Flight && <Plane className="w-5 h-5 text-purple-600 mr-2" />}
                          {booking.Train && <Train className="w-5 h-5 text-orange-600 mr-2" />}
                          {booking.Cab && <Car className="w-5 h-5 text-pink-600 mr-2" />}
                          <h3 className="font-semibold text-gray-900">
                            {booking.Hotel?.name || 
                             booking.Package?.title || 
                             booking.Flight?.airline || 
                             booking.Train?.trainName || 
                             booking.Cab?.cabType || 
                             `Booking #${booking.id}`}
                          </h3>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2">
                          {booking.Hotel ? (
                            <span>Hotel Room: {booking.HotelRoom?.roomType || 'Standard'}</span>
                          ) : booking.Package ? (
                            <span>Tour Package</span>
                          ) : booking.Flight ? (
                            <span>Flight: {booking.Flight.flightNumber}</span>
                          ) : booking.Train ? (
                            <span>Train: {booking.Train.trainNumber}</span>
                          ) : booking.Cab ? (
                            <span>Cab: {booking.Cab.vehicleModel}</span>
                          ) : (
                            <span>General Booking</span>
                          )}
                        </p>
                        
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {booking.checkInDate && booking.checkOutDate ? (
                            <span>{new Date(booking.checkInDate).toLocaleDateString()} - {new Date(booking.checkOutDate).toLocaleDateString()}</span>
                          ) : (
                            <span>{booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : 'N/A'}</span>
                          )}
                        </div>
                        
                        <div className="flex items-center mt-1 text-sm text-gray-500">
                          <CreditCard className="w-4 h-4 mr-1" />
                          ₹{booking.totalAmount ? booking.totalAmount.toLocaleString() : '0'}
                        </div>
                      </div>
                      
                      <div className="text-right ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          booking.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {booking.status || 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default BookingHistory;