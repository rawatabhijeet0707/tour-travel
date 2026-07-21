import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, MapPin, DollarSign, Clock, ArrowRight, Heart } from 'lucide-react';

const Careers = () => {
  const jobs = [
    { 
      title: 'Travel Consultant', 
      department: 'Sales',
      location: 'Mumbai, India',
      type: 'Full-time',
      salary: '₹3,50,000 - ₹5,00,000',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=400&q=80',
      description: 'Help clients plan their dream vacations and provide expert travel advice.'
    },
    { 
      title: 'Marketing Manager', 
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      salary: '₹5,00,000 - ₹7,00,000',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80',
      description: 'Lead marketing campaigns and brand initiatives for Tour Travel.'
    },
    { 
      title: 'Customer Success Rep', 
      department: 'Support',
      location: 'Delhi, India',
      type: 'Full-time',
      salary: '₹3,00,000 - ₹4,50,000',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80',
      description: 'Provide exceptional support to travelers throughout their journey.'
    },
    { 
      title: 'Content Writer', 
      department: 'Content',
      location: 'Remote',
      type: 'Part-time',
      salary: '₹2,50,000 - ₹3,50,000',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=400&q=80',
      description: 'Create engaging travel guides, blog posts, and destination content.'
    },
    { 
      title: 'Software Developer', 
      department: 'Technology',
      location: 'Bangalore, India',
      type: 'Full-time',
      salary: '₹6,00,000 - ₹9,00,000',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80',
      description: 'Build and maintain our travel booking platform and mobile apps.'
    },
    { 
      title: 'Operations Manager', 
      department: 'Operations',
      location: 'Mumbai, India',
      type: 'Full-time',
      salary: '₹4,50,000 - ₹6,50,000',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80',
      description: 'Oversee daily operations and ensure smooth travel experiences.'
    }
  ];

  const benefits = [
    { icon: DollarSign, title: 'Competitive Salary', desc: 'Industry-leading compensation packages' },
    { icon: Clock, title: 'Flexible Hours', desc: 'Work-life balance with flexible schedules' },
    { icon: MapPin, title: 'Remote Options', desc: 'Work from anywhere in the world' },
    { icon: Users, title: 'Growth Opportunities', desc: 'Career advancement and training programs' }
  ];

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Join Our Team</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Travgo, we're passionate about creating unforgettable travel experiences. Join our team of dedicated professionals who share a love for exploration and a commitment to excellence.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We offer competitive benefits, a supportive work environment, and opportunities to grow your career while helping others discover the world.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Careers" className="rounded-3xl shadow-2xl object-cover h-[500px] w-full" />
          </motion.div>
        </div>

        {/* Benefits Section */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Work With Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 text-center"
            >
              <benefit.icon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Open Positions */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Open Positions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img src={job.image} alt={job.title} className="w-full h-40 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{job.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-500">
                    <Briefcase className="w-4 h-4 mr-2" /> {job.department}
                  </div>
                  <div className="flex items-center text-gray-500">
                    <MapPin className="w-4 h-4 mr-2" /> {job.location}
                  </div>
                  <div className="flex items-center text-gray-500">
                    <Clock className="w-4 h-4 mr-2" /> {job.type}
                  </div>
                  <div className="flex items-center text-gray-500">
                    <DollarSign className="w-4 h-4 mr-2" /> {job.salary}
                  </div>
                </div>
                <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2">
                  Apply Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Culture Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white"
        >
          <Heart className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Our Culture</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            We believe in work-life balance, continuous learning, and celebrating successes together. Our team is diverse, passionate, and committed to making travel accessible to everyone.
          </p>
        </motion.div>

      </div>
    </div>
  );
};
export default Careers;
