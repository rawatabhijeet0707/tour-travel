import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Star, Clock, Users, Filter } from 'lucide-react';
import api from '../services/api';

const TourPackages = () => {
  const [searchParams] = useSearchParams();
  const searchQ = searchParams.get('search') || '';
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [maxPrice, setMaxPrice] = useState(50000);
  const [selectedDurations, setSelectedDurations] = useState([]);
  const [sort, setSort] = useState('recommended');

  const fetchPackages = () => {
    setLoading(true);
    let url = `/packages?limit=50`;
    if (searchQ) url += `&search=${searchQ}`;
    if (maxPrice) url += `&maxPrice=${maxPrice}`;
    if (selectedDurations.length > 0) url += `&duration=${selectedDurations.join(',')}`;
    if (sort !== 'recommended') url += `&sort=${sort}`;
    
    api.get(url).then(res => {
      setPackages(res.data.data || []);
      setLoading(false);
    }).catch(console.error);
  };

  useEffect(() => {
    fetchPackages();
  }, [searchQ, sort]);

  const handleApplyFilters = () => {
    fetchPackages();
  };

  const handleDurationChange = (val) => {
    setSelectedDurations(prev => 
      prev.includes(val) ? prev.filter(d => d !== val) : [...prev, val]
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-12">
      <div className="bg-gray-900 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Explore Our Packages</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Find the perfect getaway from our handpicked premium tours.</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full md:w-1/4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-lg font-bold flex items-center mb-6"><Filter className="w-5 h-5 mr-2"/> Filters</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
                  <input type="range" min="0" max="100000" step="1000" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="w-full accent-blue-600" />
                  <div className="flex justify-between text-sm text-gray-500 mt-2"><span>₹0</span><span>₹{maxPrice}</span></div>
                </div>
                <hr/>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <div className="space-y-2">
                    <label className="flex items-center"><input type="checkbox" checked={selectedDurations.includes('1-3')} onChange={() => handleDurationChange('1-3')} className="rounded text-blue-600 focus:ring-blue-600 mr-2"/> 1-3 Days</label>
                    <label className="flex items-center"><input type="checkbox" checked={selectedDurations.includes('4-7')} onChange={() => handleDurationChange('4-7')} className="rounded text-blue-600 focus:ring-blue-600 mr-2"/> 4-7 Days</label>
                    <label className="flex items-center"><input type="checkbox" checked={selectedDurations.includes('8+')} onChange={() => handleDurationChange('8+')} className="rounded text-blue-600 focus:ring-blue-600 mr-2"/> 8+ Days</label>
                  </div>
                </div>
                <button onClick={handleApplyFilters} className="w-full bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition">Apply Filters</button>
              </div>
            </div>
          </div>
          
          {/* Packages Grid */}
          <div className="w-full md:w-3/4">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-600">Showing {packages.length} results {searchQ && `for "${searchQ}"`}</p>
              <select value={sort} onChange={e => setSort(e.target.value)} className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-blue-600">
                <option value="recommended">Sort by: Recommended</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {loading ? (
                [1,2,3,4].map(i => <div key={i} className="bg-white rounded-2xl h-96 animate-pulse"></div>)
              ) : packages.length > 0 ? packages.map(pkg => (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={pkg.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col group">
                  <div className="relative h-60 overflow-hidden">
                    <img src={pkg.image ? (pkg.image ? (pkg.image.startsWith('http') ? pkg.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${pkg.image}`) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${pkg.image}`) : "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800"} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold text-blue-600 flex items-center shadow">
                      <Star className="w-3 h-3 text-yellow-500 mr-1 fill-yellow-500" /> 4.8
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.title || 'Amazing Tour Package'}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{pkg.description || 'Experience the best of this destination with our curated itinerary.'}</p>
                    <div className="flex space-x-4 text-sm text-gray-500 mb-6 mt-auto">
                      <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {pkg.duration || 5} Days</span>
                      <span className="flex items-center"><MapPin className="w-4 h-4 mr-1"/> Multi-city</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-auto">
                      <div>
                        <p className="text-sm text-gray-500">Price</p>
                       <p className="text-xl font-bold text-blue-600">₹{pkg.price || 999}</p>
                      </div>
                      <Link to={`/packages/${pkg.id}`} className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition">Details</Link>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-gray-100">
                  <p className="text-gray-500 text-lg">No packages found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TourPackages;
