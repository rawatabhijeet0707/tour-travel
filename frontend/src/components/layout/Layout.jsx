import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Plane, Menu, X, User, Globe, Hash, MessageCircle, MapPin, Phone, Mail, LogOut, MoreVertical, ChevronRight, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Cart from '../Cart';
import logo from '../../assets/logo.png';

const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const additionalPages = [
    { name: 'About Us', path: '/about', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80' },
    { name: 'Services', path: '/services', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80' },
    { name: 'Testimonials', path: '/testimonials', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80' },
    { name: 'FAQ', path: '/faq', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80' },
    { name: 'Careers', path: '/careers', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80' },
    { name: 'Partners', path: '/partners', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80' }
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const navbarClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled || !isHome ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
  }`;
  
  const textClasses = isScrolled || !isHome ? 'text-gray-800' : 'text-white';
  const logoClasses = isScrolled || !isHome ? 'text-primary' : 'text-white';

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <nav className={navbarClasses}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Tour Travel" className="h-12 w-auto" />
            </Link>
            
            <div className={`hidden md:flex space-x-8 font-medium ${textClasses}`}>
              <Link to="/packages" className="hover:text-orange-500 transition">Packages</Link>
              <Link to="/destinations" className="hover:text-orange-500 transition">Destinations</Link>
              <Link to="/hotels" className="hover:text-orange-500 transition">Hotels</Link>
              <Link to="/flights" className="hover:text-orange-500 transition">Flights</Link>
              <Link to="/trains" className="hover:text-orange-500 transition">Trains</Link>
              <Link to="/cabs" className="hover:text-orange-500 transition">Cabs</Link>
              <Link to="/gallery" className="hover:text-orange-500 transition">Gallery</Link>
              <Link to="/blog" className="hover:text-orange-500 transition">Blog</Link>
              <Link to="/contact" className="hover:text-orange-500 transition">Contact</Link>
              
              {/* 3-dot dropdown menu */}
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`hover:text-orange-500 transition ${textClasses}`}
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                    <div className="p-2">
                      {additionalPages.map((page) => (
                        <Link
                          key={page.path}
                          to={page.path}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition group"
                        >
                          <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                            <img 
                              src={page.image} 
                              alt={page.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 text-sm">{page.name}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {/* Cart Button */}
              <button 
                onClick={() => setCartOpen(true)}
                className={`relative flex items-center hover:text-orange-500 transition font-medium ${textClasses}`}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {user ? (
                <>
                  <Link to="/dashboard" className={`flex items-center hover:text-orange-500 transition font-medium ${textClasses}`}>
                    <User className="w-5 h-5 mr-1" /> {user.name}
                  </Link>
                  <button onClick={handleLogout} className={`flex items-center hover:text-orange-500 transition font-medium ${textClasses}`}>
                    <LogOut className="w-5 h-5 mr-1" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className={`flex items-center hover:text-orange-500 transition font-medium ${textClasses}`}>
                    <User className="w-5 h-5 mr-1" /> Login
                  </Link>
                  <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            <div className="md:hidden flex items-center space-x-4">
              {/* Cart Button */}
              <button 
                onClick={() => setCartOpen(true)}
                className={`relative flex items-center hover:text-orange-500 transition ${textClasses}`}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={textClasses}>
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-4 pb-6 overflow-y-auto">
          <div className="flex flex-col space-y-6 text-xl font-medium text-gray-800">
            <Link to="/packages" onClick={() => setMobileMenuOpen(false)}>Packages</Link>
            <Link to="/destinations" onClick={() => setMobileMenuOpen(false)}>Destinations</Link>
            <Link to="/hotels" onClick={() => setMobileMenuOpen(false)}>Hotels</Link>
            <Link to="/gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <hr />
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-left text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                <Link to="/register" className="text-blue-600" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}

      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <Link to="/" className="flex items-center mb-6">
                <img src={logo} alt="Tour Travel" className="h-12 w-auto" />
              </Link>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Experience the world with premium travel packages tailored just for you. Your journey begins here.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition"><Globe size={20} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition"><Hash size={20} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition"><MessageCircle size={20} /></a>
              </div>
            </div>
            
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="hover:text-blue-500 transition">About Us</Link></li>
                <li><Link to="/services" className="hover:text-blue-500 transition">Services</Link></li>
                <li><Link to="/packages" className="hover:text-blue-500 transition">Tour Packages</Link></li>
                <li><Link to="/destinations" className="hover:text-blue-500 transition">Destinations</Link></li>
                <li><Link to="/testimonials" className="hover:text-blue-500 transition">Testimonials</Link></li>
                <li><Link to="/faq" className="hover:text-blue-500 transition">FAQ</Link></li>
                <li><Link to="/careers" className="hover:text-blue-500 transition">Careers</Link></li>
                <li><Link to="/partners" className="hover:text-blue-500 transition">Partners</Link></li>
                <li><Link to="/blog" className="hover:text-blue-500 transition">Travel Blog</Link></li>
                <li><Link to="/contact" className="hover:text-blue-500 transition">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mb-6">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex items-start"><MapPin className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0"/> <span>123 Travel Avenue, New York, NY 10012, USA</span></li>
                <li className="flex items-center"><Phone className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0"/> <span>+1 234 567 8900</span></li>
                <li className="flex items-center"><Mail className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0"/> <span>info@travgo.com</span></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mb-6">Newsletter</h3>
              <p className="text-gray-400 mb-4">Subscribe to get the latest offers and travel guides.</p>
              <form className="flex" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Email Address" className="bg-gray-800 text-white px-4 py-3 rounded-l-lg w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
                <button className="bg-blue-600 px-4 py-3 rounded-r-lg text-white hover:bg-blue-700 transition">Send</button>
              </form>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Travgo. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
              <Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
};

export default Layout;