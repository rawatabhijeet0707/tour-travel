import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, CalendarDays, Package, Building, DollarSign, 
  ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown,
  Calendar, Download, ChevronRight, Sparkles
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import adminApi from '../../services/adminApi';

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    packages: 0,
    hotels: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);

  const revenueData = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 2000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
    { name: 'Jul', value: 3490 },
  ];

  const bookingData = [
    { name: 'Mon', bookings: 12 },
    { name: 'Tue', bookings: 19 },
    { name: 'Wed', bookings: 15 },
    { name: 'Thu', bookings: 22 },
    { name: 'Fri', bookings: 28 },
    { name: 'Sat', bookings: 35 },
    { name: 'Sun', bookings: 42 },
  ];

  useEffect(() => {
    Promise.all([
      adminApi.get('/users').catch(() => ({ data: { data: [] } })),
      adminApi.get('/bookings').catch(() => ({ data: { data: [] } })),
      adminApi.get('/packages').catch(() => ({ data: { data: [] } })),
      adminApi.get('/hotels').catch(() => ({ data: { data: [] } })),
    ]).then(([usersRes, bookingsRes, packagesRes, hotelsRes]) => {
      setStats({
        users: usersRes.data.data?.length || 0,
        bookings: bookingsRes.data.data?.length || 0,
        packages: packagesRes.data.data?.length || 0,
        hotels: hotelsRes.data.data?.length || 0,
        revenue: (bookingsRes.data.data?.length || 0) * 1250
      });
      setLoading(false);
    });
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const StatCard = ({ title, value, icon: Icon, trend, trendValue, color, gradient }) => (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100/50 overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
      
      <div className="relative z-10 flex justify-between items-start mb-3 md:mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs md:text-sm font-medium text-gray-500 mb-1 truncate">{title}</p>
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 truncate">{value}</h3>
        </div>
        <div className={`p-2 md:p-3 rounded-xl ${color} shadow-lg shadow-${color.split(' ')[1]}/30 flex-shrink-0 ml-2`}>
          <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
      </div>
      <div className="relative z-10 mt-auto flex items-center text-xs md:text-sm">
        {trend === 'up' ? (
          <span className="flex items-center text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full">
            <TrendingUp className="w-3 h-3 md:w-4 md:h-4 mr-1" /> {trendValue}
          </span>
        ) : (
          <span className="flex items-center text-rose-600 font-medium bg-rose-50 px-2 py-0.5 rounded-full">
            <TrendingDown className="w-3 h-3 md:w-4 md:h-4 mr-1" /> {trendValue}
          </span>
        )}
        <span className="text-gray-400 ml-2 hidden sm:inline">vs last month</span>
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-blue-600 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6 p-4 md:p-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div className="w-full md:w-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2 flex-wrap">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dashboard</span>
            <span className="text-xs md:text-sm font-normal text-gray-400 bg-gray-100 px-2 md:px-3 py-1 rounded-full">Overview</span>
          </h1>
          <p className="text-xs md:text-sm text-gray-500 mt-1 flex items-center gap-1">
            <Calendar className="w-3 h-3 md:w-4 md:h-4" /> {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 md:flex-none bg-white border border-gray-200 text-gray-700 px-4 md:px-5 py-2.5 rounded-xl text-xs md:text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition shadow-sm flex items-center justify-center gap-2"
          >
            <Calendar className="w-3 h-3 md:w-4 md:h-4" /> Last 30 Days
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 md:flex-none bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 md:px-6 py-2.5 rounded-xl text-xs md:text-sm font-medium hover:shadow-lg transition shadow-md flex items-center justify-center gap-2"
          >
            <Download className="w-3 h-3 md:w-4 md:h-4" /> Export Report
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
      >
        <StatCard 
          title="Total Revenue" 
          value={`₹${stats.revenue.toLocaleString()}`} 
          icon={DollarSign} 
          trend="up" 
          trendValue="12.5%" 
          color="bg-emerald-500"
          gradient="from-emerald-400 to-teal-400"
        />
        <StatCard 
          title="Total Bookings" 
          value={stats.bookings} 
          icon={CalendarDays} 
          trend="up" 
          trendValue="8.2%" 
          color="bg-blue-500"
          gradient="from-blue-400 to-indigo-400"
        />
        <StatCard 
          title="Total Users" 
          value={stats.users} 
          icon={Users} 
          trend="up" 
          trendValue="5.1%" 
          color="bg-purple-500"
          gradient="from-purple-400 to-pink-400"
        />
        <StatCard 
          title="Active Packages" 
          value={stats.packages} 
          icon={Package} 
          trend="up" 
          trendValue="2.4%" 
          color="bg-orange-500"
          gradient="from-orange-400 to-amber-400"
        />
        <StatCard 
          title="Partner Hotels" 
          value={stats.hotels} 
          icon={Building} 
          trend="down" 
          trendValue="1.2%" 
          color="bg-rose-500"
          gradient="from-rose-400 to-pink-400"
        />
      </motion.div>

      {/* Charts */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-6"
      >
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 p-4 md:p-6 hover:shadow-xl transition-shadow duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6 gap-2">
            <h2 className="text-base md:text-lg font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
              Revenue Analytics
            </h2>
            <span className="text-xs text-gray-400 bg-gray-50 px-2 md:px-3 py-1 rounded-full whitespace-nowrap">Last 7 months</span>
          </div>
          <div className="h-56 md:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '12px' }} 
                  labelStyle={{ fontWeight: '600' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 p-4 md:p-6 hover:shadow-xl transition-shadow duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6 gap-2">
            <h2 className="text-base md:text-lg font-bold text-gray-900 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
              Weekly Bookings
            </h2>
            <span className="text-xs text-gray-400 bg-gray-50 px-2 md:px-3 py-1 rounded-full whitespace-nowrap">This week</span>
          </div>
          <div className="h-56 md:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                <Tooltip 
                  cursor={{fill: '#f3f4f6'}} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '12px' }}
                  labelStyle={{ fontWeight: '600' }}
                />
                <Bar dataKey="bookings" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Optional bottom decorative */}
      <motion.div 
        variants={itemVariants}
        className="mt-2 flex justify-end text-xs text-gray-400"
      >
        <span>Last updated: {new Date().toLocaleTimeString()}</span>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;