import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CreditCard, ShieldCheck, Wallet, Car, UserCircle, Tag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { createRazorpayOrder, createPayUOrder, verifyPayment } from '../../services/paymentService';
import toast from 'react-hot-toast';

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const packageId = searchParams.get('packageId');
  const flightId = searchParams.get('flightId');
  const date = searchParams.get('date');
  const passengers = parseInt(searchParams.get('passengers')) || 1;
  
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0);
  const [packageData, setPackageData] = useState(null);
  const [flightData, setFlightData] = useState(null);

  // Addons State
  const [vehicles, setVehicles] = useState([]);
  const [guides, setGuides] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedGuide, setSelectedGuide] = useState('');
  
  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        let baseAmount = 0;
        if (packageId) {
          const res = await api.get(`/packages/${packageId}`);
          setPackageData(res.data);
          baseAmount = (res.data.price || 0) * passengers;
        } else if (flightId) {
          const res = await api.get(`/flights/${flightId}`);
          setFlightData(res.data);
          baseAmount = (res.data.price || 0) * passengers;
        }
        setAmount(baseAmount);
        
        // Fetch addons
        try {
          const vRes = await api.get('/vehicles');
          setVehicles(vRes.data.data || vRes.data);
        } catch (e) {
          console.log('Vehicles not available');
        }
        try {
          const gRes = await api.get('/tour-guides');
          setGuides(gRes.data.data || gRes.data);
        } catch (e) {
          console.log('Tour guides not available');
        }
      } catch (err) {
        console.error('Checkout error:', err);
        toast.error('Failed to load checkout details');
      }
    };
    fetchDetails();
  }, [packageId, flightId, passengers]);

  // Recalculate amount when addons change
  useEffect(() => {
    let base = ((packageData?.price || 0) * passengers) + ((flightData?.price || 0) * passengers);
    if (selectedVehicle) {
      const v = vehicles.find(x => x.id.toString() === selectedVehicle);
      if (v) base += (v.pricePerDay || 0);
    }
    if (selectedGuide) {
      // Assuming guide has a flat fee or something, maybe let's say flat 1000 for simplicity if not in DB
      base += 1000;
    }
    
    // Apply discount
    if (discount > 0) {
      base = base - (base * (discount / 100));
    }
    
    setAmount(Math.round(base));
  }, [selectedVehicle, selectedGuide, discount, packageData, flightData, vehicles, passengers]);

  const applyCoupon = async () => {
    try {
      const res = await api.get('/coupons');
      const coupons = res.data.data || res.data;
      const valid = coupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());
      if (valid) {
        setDiscount(valid.discount);
        toast.success(`Coupon Applied! ${valid.discount}% off`);
      } else {
        toast.error('Invalid coupon code');
        setDiscount(0);
      }
    } catch (err) {
      toast.error('Error verifying coupon');
    }
  };

  const handleRazorpayPayment = async () => {
    try {
      setLoading(true);
      const order = await createRazorpayOrder(amount);
      
      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: 'Travgo Tours',
        description: 'Booking Payment',
        order_id: order.id,
        handler: async (response) => {
          await verifyPayment({
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            signature: response.razorpay_signature,
            method: 'razorpay',
            userId: user.id,
            packageId: packageId || null,
            flightId: flightId || null,
            amount,
            checkInDate: date || null,
            passengers
          });
          navigate('/payment/success');
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: ''
        },
        theme: {
          color: '#3b82f6'
        }
      };
      
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error('Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePayUPayment = async () => {
    try {
      setLoading(true);
      const order = await createPayUOrder(
        amount,
        'Booking Payment',
        user.name.split(' ')[0],
        user.email,
        ''
      );
      
      const form = document.createElement('form');
      form.action = 'https://test.payu.in/_payment';
      form.method = 'POST';
      
      Object.keys(order).forEach(key => {
        const input = document.createElement('input');
        input.name = key;
        input.value = order[key];
        form.appendChild(input);
      });
      
      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      toast.error('Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (paymentMethod === 'razorpay') {
      await handleRazorpayPayment();
    } else if (paymentMethod === 'payu') {
      await handlePayUPayment();
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Secure Checkout</h1>
        
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-12">
            
            {/* Order Summary */}
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Order Summary</h2>
                {packageData && <p className="text-gray-500">Package: {packageData.title}</p>}
                {flightData && <p className="text-gray-500">Flight: {flightData.airline} ({flightData.flightNumber})</p>}
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="text-3xl font-bold text-blue-600">₹{amount}.00</p>
              </div>
            </div>

            {/* Addons Section */}
            <div className="mb-8 pb-8 border-b border-gray-100 space-y-6">
              <h3 className="text-lg font-bold text-gray-900">Optional Add-ons (Admin Configured)</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center"><Car className="w-4 h-4 mr-1"/> Add Vehicle</label>
                  <select 
                    value={selectedVehicle} 
                    onChange={e => setSelectedVehicle(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">None</option>
                    {Array.isArray(vehicles) && vehicles.map(v => (
                      <option key={v.id} value={v.id}>{v.model} (+₹{v.pricePerDay})</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center"><UserCircle className="w-4 h-4 mr-1"/> Add Tour Guide</label>
                  <select 
                    value={selectedGuide} 
                    onChange={e => setSelectedGuide(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">None</option>
                    {Array.isArray(guides) && guides.map(g => (
                      <option key={g.id} value={g.id}>{g.name} - {g.language} (+₹1000)</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center"><Tag className="w-4 h-4 mr-1"/> Discount Coupon</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter Coupon Code" 
                    value={couponCode}
                    onChange={e => setCouponCode(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
                  />
                  <button type="button" onClick={applyCoupon} className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-2 text-blue-600" /> Select Payment Method
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-4 rounded-xl border-2 transition ${paymentMethod === 'razorpay' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}
                >
                  <div className="flex items-center justify-center">
                    <Wallet className="w-6 h-6 mr-2" />
                    <span className="font-medium">Razorpay</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('payu')}
                  className={`p-4 rounded-xl border-2 transition ${paymentMethod === 'payu' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}
                >
                  <div className="flex items-center justify-center">
                    <CreditCard className="w-6 h-6 mr-2" />
                    <span className="font-medium">PayU</span>
                  </div>
                </button>
              </div>

              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center shadow-lg shadow-blue-500/30 disabled:opacity-50"
                >
                  <ShieldCheck className="w-5 h-5 mr-2" /> {loading ? 'Processing...' : `Pay ₹${amount}`}
                </button>
              </div>
              <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center">
                Your payment is encrypted and 100% secure.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;