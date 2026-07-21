import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, Calendar, Users, Search, Star, ArrowRight, ShieldCheck, 
  Heart, Clock, MessageSquare, Percent, Mail, Phone, 
  MapPin as Pin, MessageCircle, ChevronRight, Sparkles, 
  Globe, Compass, Camera, Zap
} from 'lucide-react';
import api from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [stats, setStats] = useState({ travelers: 0, destinations: 0, tours: 0, years: 0 });
  const [offers, setOffers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [siteSettings, setSiteSettings] = useState(null);
  const [hoveredPackage, setHoveredPackage] = useState(null);
  const [hoveredDest, setHoveredDest] = useState(null);
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    api.get('/packages').then(res => {
      console.log('Packages response:', res.data);
      setPackages(res.data.data || res.data || []);
    }).catch(console.error);
    api.get('/destinations?limit=4').then(res => setDestinations(res.data.data || [])).catch(console.error);
    api.get('/testimonials').then(res => setTestimonials(res.data || [])).catch(console.error);
    api.get('/stats').then(res => setStats(res.data || { travelers: 0, destinations: 0, tours: 0, years: 0 })).catch(console.error);
    api.get('/offers').then(res => setOffers(res.data || [])).catch(console.error);
    api.get('/blogs?limit=3').then(res => setBlogs(res.data.data || [])).catch(console.error);
    api.get('/site-settings').then(res => setSiteSettings(res.data || null)).catch(console.error);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/packages?search=${searchQuery}`);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const pulseGlow = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-b from-gray-50 to-white">
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover scale-105"
            style={{ transform: `translateY(${y.get()})` }}
          >
            <source 
              src="/Watch%20India%20in%204K%20_%20One-Minute%20Cinematic%20Travel%20Video%20_%20India%20Places%20to%20Visit.mp4" 
              type="video/mp4" 
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
          
          <motion.div 
            className="absolute top-20 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div 
            className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-xl text-white px-5 py-2.5 rounded-full text-sm font-semibold mb-8 border border-white/25 shadow-lg"
              animate={pulseGlow}
            >
              <Sparkles size={16} className="text-yellow-300" />
              Explore the World with Us
            </motion.span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 drop-shadow-2xl leading-tight tracking-tight"
          >
            Discover Your Next
            <br />
            <span className="bg-gradient-to-r from-orange-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
              Adventure
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-200 mb-12 font-light drop-shadow-lg max-w-2xl mx-auto leading-relaxed"
          >
            Explore the world's most beautiful destinations with our premium curated tour packages.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.6, duration: 0.8, type: "spring", stiffness: 100 }}
            className="bg-white/15 backdrop-blur-2xl p-2.5 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 max-w-3xl mx-auto border border-white/25"
          >
            <div className="flex-1 flex items-center bg-white/95 backdrop-blur rounded-xl px-5 py-4 shadow-inner">
              <MapPin className="text-gray-500 mr-3 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Where to?" 
                className="w-full focus:outline-none text-gray-800 bg-transparent placeholder-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSearch}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-12 py-4 rounded-xl font-bold hover:shadow-xl transition-all duration-300 flex items-center justify-center shadow-lg shadow-blue-600/30"
            >
              <Search className="w-5 h-5 mr-2" /> Search
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {['Beach', 'Mountain', 'City', 'Adventure', 'Cultural'].map((tag) => (
              <span key={tag} className="px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20 hover:bg-white/20 transition cursor-pointer font-medium">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
          animate={{
            y: [0, 10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Counter */}
      <motion.section 
        className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {[
              { icon: Users, value: stats.travelers || 5000, label: 'Happy Travelers' },
              { icon: MapPin, value: stats.destinations || 50, label: 'Destinations' },
              { icon: Calendar, value: stats.tours || 200, label: 'Tours Completed' },
              { icon: Star, value: stats.years || 10, label: 'Years Experience' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.25)"
                }}
                className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 text-center border border-white/20 transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div 
                  className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-white/30 to-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-lg"
                  animate={floatAnimation}
                >
                  <stat.icon size={32} className="text-white" />
                </motion.div>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                  {stat.value.toLocaleString()}+
                </h3>
                <p className="text-blue-100 text-sm md:text-base font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Features */}
      <section className="py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-5">
              <Zap size={16} />
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
              Travel with <span className="text-blue-600">Confidence</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">We provide the best travel experiences with safety and comfort</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: ShieldCheck, title: "Secure Booking", desc: "Your payments and personal data are heavily protected with bank-grade encryption.", gradient: "from-blue-500 to-cyan-500" },
              { icon: Heart, title: "Curated Experiences", desc: "Handpicked tours offering the best local experiences and hidden gems.", gradient: "from-pink-500 to-rose-500" },
              { icon: Clock, title: "24/7 Support", desc: "We are always here to help you anywhere in the world, anytime.", gradient: "from-purple-500 to-indigo-500" }
            ].map((f, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.03,
                  rotateY: 3,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.12)"
                }}
                className="group relative bg-white rounded-3xl p-8 text-center border border-gray-100 hover:border-transparent transition-all duration-500 shadow-xl hover:shadow-2xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}></div>
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-br ${f.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <f.icon size={34} className="text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-blue-600 font-medium inline-flex items-center gap-1">
                    Learn More <ChevronRight size={16} />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-100/20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
          >
            <div>
              <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-5">
                <Globe size={16} />
                Explore
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                Popular <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Destinations</span>
              </h2>
              <p className="text-gray-600 max-w-2xl text-lg leading-relaxed">Explore our most visited places and get inspired for your next journey.</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/destinations" className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition shadow-lg hover:shadow-xl">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {destinations.length > 0 ? destinations.map((dest, i) => (
              <motion.div 
                key={dest.id} 
                variants={fadeInUp}
                className={`relative rounded-3xl overflow-hidden group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                onMouseEnter={() => setHoveredDest(dest.id)}
                onMouseLeave={() => setHoveredDest(null)}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 30px 80px rgba(0,0,0,0.3)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className={`w-full ${i === 0 ? 'h-96' : 'h-56'} bg-gray-300 overflow-hidden`}>
                  <motion.img 
                    src={dest.image ? (dest.image ? (dest.image.startsWith('http') ? dest.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${dest.image}`) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${dest.image}`) : `https://source.unsplash.com/random/800x600/?${dest.city || dest.country || 'travel'}`} 
                    alt={dest.city} 
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.7 }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <motion.h3 
                    className="text-2xl font-bold drop-shadow-lg"
                    animate={hoveredDest === dest.id ? { x: 10 } : { x: 0 }}
                  >
                    {dest.city || dest.country}
                  </motion.h3>
                  <p className="text-gray-200 flex items-center mt-1 text-sm">
                    <MapPin className="w-4 h-4 mr-1" /> {dest.country}
                  </p>
                  {i === 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={hoveredDest === dest.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      className="mt-3"
                    >
                      <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        4.9 (120 reviews)
                      </span>
                    </motion.div>
                  )}
                </div>
                {i === 0 && (
                  <motion.div 
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-blue-600 shadow-lg"
                    whileHover={{ scale: 1.1 }}
                  >
                    Featured
                  </motion.div>
                )}
              </motion.div>
            )) : (
              [1,2,3,4].map(i => (
                <div key={i} className={`bg-gray-200 animate-pulse ${i === 0 ? 'h-96 md:col-span-2 md:row-span-2' : 'h-56'} rounded-3xl`}></div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-5">
              <Compass size={16} />
              Best Deals
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
              Featured <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Packages</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Handpicked exclusively for you. Dive into luxury and adventure.</p>
          </motion.div>
            
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {packages.length > 0 ? packages.map((pkg) => (
              <motion.div 
                key={pkg.id} 
                variants={fadeInUp}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col"
                whileHover={{ 
                  y: -8,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={pkg.image ? (pkg.image.startsWith('http') ? pkg.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${pkg.image}`) : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800"} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-sm font-bold text-blue-600 flex items-center shadow">
                    <Star className="w-3 h-3 text-yellow-500 mr-1 fill-yellow-500" /> 4.8
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight group-hover:text-blue-600 transition">
                    {pkg.title || 'Premium Tour Package'}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{pkg.description || 'Experience the best of this destination with our curated itinerary.'}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 mt-auto">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {pkg.duration || 5} Days</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Multi-city</span>
                  </div>
                  
                  <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-auto">
                    <div>
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="text-2xl font-bold text-blue-600">₹{pkg.price || 999}</p>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link to={`/packages/${pkg.id}`} className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-600 transition inline-flex items-center gap-2">
                        Details <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )) : (
              [1,2,3,4,5,6].map(i => <div key={i} className="bg-gray-100 animate-pulse h-96 rounded-2xl"></div>)
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/packages" className="inline-flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-700 text-white px-10 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105">
              Explore All Packages <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Offers/Promotions */}
      {offers.length > 0 && (
        <section className="py-28 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-black/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <motion.span 
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur text-white px-6 py-2.5 rounded-full text-sm font-semibold mb-5 border border-white/30"
                animate={pulseGlow}
              >
                <Percent size={16} />
                Limited Time Offers
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
                Special <span className="text-yellow-300">Deals</span>
              </h2>
              <p className="text-orange-100 max-w-2xl mx-auto text-lg leading-relaxed">Limited time deals you don't want to miss!</p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {offers.slice(0, 3).map((offer) => (
                <motion.div 
                  key={offer.id} 
                  variants={fadeInUp}
                  className="group bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20 hover:border-white/40 transition-all duration-500"
                  whileHover={{ 
                    scale: 1.05,
                    y: -10,
                    boxShadow: "0 40px 80px rgba(0,0,0,0.3)"
                  }}
                >
                  <div className="h-56 overflow-hidden relative">
                    {offer.image ? (
                      <img src={offer.image ? (offer.image.startsWith('http') ? offer.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${offer.image}`) : `https://source.unsplash.com/random/800x400/?offer,discount`} alt={offer.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                        <Percent size={60} className="text-white/50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <motion.span 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-1.5 rounded-full text-sm font-bold shadow-lg"
                        animate={pulseGlow}
                      >
                        {offer.discount || 'Special Offer'}
                      </motion.span>
                      {offer.expiryDate && (
                        <span className="text-white/80 text-sm bg-black/20 px-3 py-1 rounded-full backdrop-blur">
                          Expires: {new Date(offer.expiryDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{offer.title}</h3>
                    <p className="text-white/80 mb-4">{offer.description}</p>
                    <motion.button 
                      className="bg-white text-gray-900 px-6 py-2.5 rounded-xl font-semibold hover:shadow-xl transition"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Grab Deal
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-28 bg-gradient-to-b from-gray-50 to-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className="inline-flex items-center gap-2 bg-green-100 text-green-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-5">
                <MessageSquare size={16} />
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                What Our <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Travelers Say</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Real experiences from real travelers.</p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {testimonials.slice(0, 3).map((testimonial) => (
                <motion.div 
                  key={testimonial.id} 
                  variants={fadeInUp}
                  className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 30px 60px rgba(0,0,0,0.12)"
                  }}
                >
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic text-lg leading-relaxed">"{testimonial.review}"</p>
                  <div className="flex items-center">
                    {testimonial.image ? (
                      <img src={testimonial.image ? (testimonial.image.startsWith('http') ? testimonial.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${testimonial.image}`) : `https://source.unsplash.com/random/100x100/?person,avatar`} alt={testimonial.name} className="w-14 h-14 rounded-full mr-4 object-cover border-2 border-blue-500" />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl mr-4">
                        {testimonial.name?.[0] || 'T'}
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      {testimonial.designation && <p className="text-gray-500 text-sm">{testimonial.designation}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Preview */}
      {blogs.length > 0 && (
        <section className="py-28 bg-white relative">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50/30 to-transparent"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
            >
              <div>
                <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-5">
                  <Camera size={16} />
                  Travel Stories
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                  Latest from <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Our Blog</span>
                </h2>
                <p className="text-gray-600 max-w-2xl text-lg leading-relaxed">Travel tips, guides, and inspiration for your next adventure.</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/blog" className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition shadow-lg hover:shadow-xl">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {blogs.slice(0, 3).map((blog) => (
                <motion.div 
                  key={blog.id} 
                  variants={fadeInUp}
                  className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 30px 60px rgba(0,0,0,0.12)"
                  }}
                >
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={blog.image ? (blog.image ? (blog.image.startsWith('http') ? blog.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${blog.image}`) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${blog.image}`) : `https://source.unsplash.com/random/800x400/?travel,${blog.title}`} 
                      alt={blog.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                      Travel
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                      {blog.content || blog.description}
                    </p>
                    <Link to={`/blog/${blog.id}`} className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1 group">
                      Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-28 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur text-white px-6 py-2.5 rounded-full text-sm font-semibold mb-6 border border-white/30"
              animate={pulseGlow}
            >
              <Mail size={16} />
              Stay Updated
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
              Subscribe to Our <span className="text-yellow-300">Newsletter</span>
            </h2>
            <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Get the latest travel deals and updates delivered to your inbox.
            </p>
            <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-lg" 
              />
              <motion.button 
                type="submit" 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-12 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      {siteSettings?.whatsapp && (
        <motion.a 
          href={`https://wa.me/${siteSettings.whatsapp.replace(/[^0-9]/g, '')}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 bg-gradient-to-r from-green-400 to-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition z-50"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            scale: [1, 1.05, 1],
            transition: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <MessageCircle size={32} />
        </motion.a>
      )}
    </div>
  );
};

export default Home;