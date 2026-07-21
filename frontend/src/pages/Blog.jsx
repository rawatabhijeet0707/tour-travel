import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Calendar, User } from 'lucide-react';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/blogs?limit=10').then(res => {
      setBlogs(res.data.data || []);
      setLoading(false);
    }).catch(console.error);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Travel Journal</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Tips, guides, and stories from our top travelers and experts.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [1,2,3].map(i => <div key={i} className="bg-white animate-pulse h-96 rounded-3xl"></div>)
          ) : blogs.length > 0 ? blogs.map(blog => (
            <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} key={blog.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 flex flex-col group">
              <div className="relative h-56 overflow-hidden">
                <img src={blog.image ? (blog.image ? (blog.image.startsWith('http') ? blog.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${blog.image}`) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${blog.image}`) : "https://images.unsplash.com/photo-1488646953014-c8cb19684b55?auto=format&fit=crop&q=80&w=800"} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center"><Calendar className="w-4 h-4 mr-1"/> {new Date(blog.createdAt).toLocaleDateString()}</span>
                  <span className="flex items-center"><User className="w-4 h-4 mr-1"/> Admin</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{blog.title || 'How to Travel Like a Pro'}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">{blog.content || 'Read on to discover the best tips and tricks for packing, saving money, and finding the hidden gems on your next trip.'}</p>
                <button className="text-blue-600 font-bold hover:text-blue-800 self-start mt-auto">Read More &rarr;</button>
              </div>
            </motion.div>
          )) : (
            <div className="col-span-full text-center py-20 text-gray-500">No blog posts available.</div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Blog;
