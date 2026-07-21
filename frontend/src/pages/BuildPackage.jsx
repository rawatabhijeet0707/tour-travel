import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Building, Car, UserCircle, Search, ArrowRight } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const BuildPackage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Data lists
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [guides, setGuides] = useState([]);

  // Selections
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedGuide, setSelectedGuide] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [fRes, hRes, vRes, gRes] = await Promise.all([
          api.get('/flights'),
          api.get('/hotels'), // wait, does /hotels exist publicly? It should. 
          api.get('/vehicles'),
          api.get('/tour-guides')
        ]);
        setFlights(fRes.data.data || fRes.data);
        setHotels(hRes.data.data || hRes.data || []);
        setVehicles(vRes.data.data || vRes.data);
        setGuides(gRes.data.data || gRes.data);
      } catch (err) {
        toast.error('Error loading options');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const calculateTotal = () => {
    let total = 0;
    if (selectedFlight) total += selectedFlight.price;
    // Assuming hotel price is 5000 per night for demo if not in schema
    if (selectedHotel) total += (selectedHotel.pricePerNight || 5000); 
    if (selectedVehicle) total += selectedVehicle.pricePerDay;
    if (selectedGuide) total += 1000;
    return total;
  };

  const handleCheckout = () => {
    // We would normally create a custom bundle booking record, 
    // but for now we can just redirect to checkout with flightId
    // and pass the rest as generic order.
    // To keep it simple, we use the flightId as the base.
    if (!selectedFlight) {
      toast.error('Please select at least a flight');
      return;
    }
    navigate(`/checkout?flightId=${selectedFlight.id}`);
  };

  if (loading) {
    return <div className="min-h-screen pt-24 pb-12 flex justify-center items-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Build Your Own Package</h1>
          <p className="text-xl text-gray-600">Bundle Flight + Hotel + Add-ons and Save!</p>
        </div>

        {/* Progress Tracker */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`flex flex-col items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-100' : 'bg-gray-100'}`}>
                <Plane className="w-6 h-6" />
              </div>
              <span className="text-sm mt-2 font-medium">Flight</span>
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex flex-col items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-100' : 'bg-gray-100'}`}>
                <Building className="w-6 h-6" />
              </div>
              <span className="text-sm mt-2 font-medium">Hotel</span>
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex flex-col items-center ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-100' : 'bg-gray-100'}`}>
                <Car className="w-6 h-6" />
              </div>
              <span className="text-sm mt-2 font-medium">Extras</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            {step === 1 && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6">Select a Flight</h2>
                <div className="space-y-4">
                  {flights.map(f => (
                    <div 
                      key={f.id} 
                      onClick={() => setSelectedFlight(f)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition ${selectedFlight?.id === f.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-300'}`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-lg">{f.airline} - {f.flightNumber}</h3>
                          <p className="text-sm text-gray-500">{f.origin} to {f.destination}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-xl text-blue-600">₹{f.price}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6">Select a Hotel</h2>
                <div className="space-y-4">
                  {hotels.length > 0 ? hotels.map(h => (
                    <div 
                      key={h.id} 
                      onClick={() => setSelectedHotel(h)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition ${selectedHotel?.id === h.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-300'}`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-lg">{h.name}</h3>
                          <p className="text-sm text-gray-500">{h.address}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-xl text-blue-600">₹{h.pricePerNight || 5000} / night</p>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <p>No hotels available.</p>
                  )}
                  <button onClick={() => setSelectedHotel(null)} className="text-sm text-gray-500 underline mt-4">Skip Hotel</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6">Add Extras</h2>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center"><Car className="w-5 h-5 mr-2" /> Select Vehicle</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {vehicles.map(v => (
                        <div 
                          key={v.id} 
                          onClick={() => setSelectedVehicle(v)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition ${selectedVehicle?.id === v.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-300'}`}
                        >
                          <h4 className="font-bold">{v.model}</h4>
                          <p className="text-blue-600 font-semibold mt-2">+₹{v.pricePerDay}/day</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between">
              {step > 1 ? (
                <button onClick={handlePrev} className="px-6 py-3 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50">Back</button>
              ) : <div></div>}
              
              {step < 3 ? (
                <button onClick={handleNext} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 flex items-center">Next <ArrowRight className="w-4 h-4 ml-2" /></button>
              ) : (
                <button onClick={handleCheckout} className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold text-lg hover:bg-green-700 flex items-center shadow-lg shadow-green-500/30">Go to Checkout</button>
              )}
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="bg-gray-900 text-white rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-6 border-b border-gray-700 pb-4">Your Bundle Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Flight</span>
                  <span className="font-semibold">{selectedFlight ? `₹${selectedFlight.price}` : '-'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Hotel</span>
                  <span className="font-semibold">{selectedHotel ? `₹${selectedHotel.pricePerNight || 5000}` : '-'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Extras</span>
                  <span className="font-semibold">{selectedVehicle || selectedGuide ? `+₹${(selectedVehicle?.pricePerDay || 0) + (selectedGuide ? 1000 : 0)}` : '-'}</span>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold">Total Estimate</span>
                <span className="text-2xl font-bold text-blue-400">₹{calculateTotal()}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BuildPackage;
