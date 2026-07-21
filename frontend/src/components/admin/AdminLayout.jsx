import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { 
  Menu, X, LogOut, LayoutDashboard, Package, Map, 
  MapPin, Flag, Navigation, Building, BedDouble, 
  Car, UserCircle, Users, CalendarDays, CreditCard, 
  Ticket, FileText, Image, MessageSquare, HelpCircle, 
  Settings, LayoutTemplate, BarChart, Percent, Plane
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminLayout = () => {
  const { admin, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  const navItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Tour Packages', path: '/admin/packages', icon: Package },
  { name: 'Categories', path: '/admin/categories', icon: Navigation },
  { name: 'Destinations', path: '/admin/destinations', icon: MapPin },
  { name: 'Countries', path: '/admin/countries', icon: Flag },
  { name: 'States', path: '/admin/states', icon: Map },
  { name: 'Cities', path: '/admin/cities', icon: MapPin },
  { name: 'Hotels', path: '/admin/hotels', icon: Building },
  { name: 'Hotel Rooms', path: '/admin/hotel-rooms', icon: BedDouble },
  { name: 'Vehicles', path: '/admin/vehicles', icon: Car },
  { name: 'Flights', path: '/admin/flights', icon: Plane },
  { name: 'Travel Guides', path: '/admin/guides', icon: UserCircle },
  { name: 'Users', path: '/admin/users', icon: Users },
  { name: 'Bookings', path: '/admin/bookings', icon: CalendarDays },
  { name: 'Payments', path: '/admin/payments', icon: CreditCard },
  { name: 'Coupons', path: '/admin/coupons', icon: Ticket },
  { name: 'Blogs', path: '/admin/blogs', icon: FileText },
  { name: 'Gallery', path: '/admin/gallery', icon: Image },
  { name: 'Testimonials', path: '/admin/testimonials', icon: MessageSquare },
  { name: 'Statistics', path: '/admin/stats', icon: BarChart },
  { name: 'Offers', path: '/admin/offers', icon: Percent },
  { name: 'FAQs', path: '/admin/faqs', icon: HelpCircle },
  { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
  { name: 'Banners', path: '/admin/banners', icon: LayoutTemplate },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
  { name: 'Payment Settings', path: '/admin/payment-settings', icon: CreditCard },
  { name: 'Site Settings', path: '/admin/site-settings', icon: Settings },
];
  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className={`bg-gray-900 text-white w-64 flex-shrink-0 transition-transform duration-300 ease-in-out z-20 ${sidebarOpen ? 'translate-x-0' : '-translate-x-64'} fixed h-full md:relative`}>
        <div className="h-16 flex items-center justify-center border-b border-gray-800 px-4">
          <h1 className="text-xl font-bold text-blue-500 flex items-center">
            <ShieldCheck className="mr-2" size={24} /> Admin Portal
          </h1>
          <button className="md:hidden ml-auto text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto h-[calc(100vh-64px)] pb-10 scrollbar-thin scrollbar-thumb-gray-700">
          <ul className="py-4 space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink 
                  to={item.path}
                  className={({ isActive }) => `flex items-center px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                >
                  <item.icon className="w-5 h-5 mr-3 shrink-0" />
                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${!sidebarOpen && 'md:-ml-64'}`}>
        
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 z-10 shrink-0">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 hover:text-gray-700 focus:outline-none">
            <Menu size={24} />
          </button>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">{admin?.name || 'Administrator'}</span>
            <button onClick={handleLogout} className="flex items-center text-sm text-red-600 hover:text-red-800 font-medium bg-red-50 px-3 py-1.5 rounded-lg transition">
              <LogOut size={16} className="mr-1" /> Logout
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const ShieldCheck = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

export default AdminLayout;