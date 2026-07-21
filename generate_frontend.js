const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'website', 'src');

const dirs = [
  'components',
  'components/layout',
  'components/ui',
  'pages',
  'pages/auth',
  'pages/user',
  'services'
];

dirs.forEach(d => {
  const p = path.join(srcDir, d);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

// Configure Tailwind
const tailwindConfig = `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#f97316'
      }
    },
  },
  plugins: [],
}
`;
fs.writeFileSync(path.join(__dirname, 'website', 'tailwind.config.js'), tailwindConfig);

const indexCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gray-50 text-gray-900 font-sans;
  }
}
`;
fs.writeFileSync(path.join(srcDir, 'index.css'), indexCss);

// API Service
const apiService = `import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/admin',
});

// Request interceptor to add token if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

export default api;
`;
fs.writeFileSync(path.join(srcDir, 'services', 'api.js'), apiService);

// Layout Component
const layoutContent = `import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Plane, Menu, User } from 'lucide-react';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2 text-primary font-bold text-xl">
              <Plane className="w-6 h-6" />
              <span>Tour&Travel</span>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link to="/packages" className="text-gray-600 hover:text-primary">Packages</Link>
              <Link to="/destinations" className="text-gray-600 hover:text-primary">Destinations</Link>
              <Link to="/hotels" className="text-gray-600 hover:text-primary">Hotels</Link>
              <Link to="/blog" className="text-gray-600 hover:text-primary">Blog</Link>
              <Link to="/contact" className="text-gray-600 hover:text-primary">Contact</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="flex items-center text-gray-600 hover:text-primary">
                <User className="w-5 h-5 mr-1" />
                <span>Login</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center"><Plane className="mr-2"/> Tour&Travel</h3>
            <p className="text-gray-400">Your premium travel partner for unforgettable experiences.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
`;
fs.writeFileSync(path.join(srcDir, 'components', 'layout', 'Layout.jsx'), layoutContent);


const pages = [
  { name: 'Home', path: '' },
  { name: 'About', path: 'about' },
  { name: 'TourPackages', path: 'packages' },
  { name: 'PackageDetails', path: 'packages/:id' },
  { name: 'Destinations', path: 'destinations' },
  { name: 'Hotels', path: 'hotels' },
  { name: 'Gallery', path: 'gallery' },
  { name: 'Blog', path: 'blog' },
  { name: 'Contact', path: 'contact' },
  { name: 'Login', path: 'login', folder: 'auth' },
  { name: 'Register', path: 'register', folder: 'auth' },
  { name: 'UserDashboard', path: 'dashboard', folder: 'user' },
  { name: 'BookingHistory', path: 'dashboard/bookings', folder: 'user' },
  { name: 'Wishlist', path: 'dashboard/wishlist', folder: 'user' },
  { name: 'Checkout', path: 'checkout' },
  { name: 'PaymentSuccess', path: 'payment/success' },
  { name: 'PaymentFailed', path: 'payment/failed' }
];

// Generate basic page components
pages.forEach(p => {
  const folder = p.folder ? p.folder + '/' : '';
  const content = \`import React from 'react';
import { motion } from 'framer-motion';

const \${p.name} = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-12"
    >
      <h1 className="text-4xl font-bold text-gray-900 mb-6">\` + p.name + \` Page</h1>
      <p className="text-gray-600">This is the \` + p.name + \` view.</p>
    </motion.div>
  );
};

export default \` + p.name + \`;
\`;
  fs.writeFileSync(path.join(srcDir, 'pages', folder + p.name + '.jsx'), content);
});

// App.jsx
const appContent = \`import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Import all pages
\` + pages.map(p => "import " + p.name + " from './pages/" + (p.folder ? p.folder + '/' : '') + p.name + "';").join('\\n') + \`

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
\` + pages.map(p => "          <Route path=\\"/" + p.path + "\\" element={<" + p.name + " />} />").join('\\n') + \`
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
\`;
fs.writeFileSync(path.join(srcDir, 'App.jsx'), appContent);

// main.jsx
const mainContent = \`import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
\`;
fs.writeFileSync(path.join(srcDir, 'main.jsx'), mainContent);

console.log('Frontend scaffolding generated successfully!');
