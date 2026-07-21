import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import About from './pages/About';
import TourPackages from './pages/TourPackages';
import PackageDetails from './pages/PackageDetails';
import Destinations from './pages/Destinations';
import Hotels from './pages/Hotels';
import Flights from './pages/Flights';
import Trains from './pages/Trains';
import Cabs from './pages/Cabs';
import BuildPackage from './pages/BuildPackage';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Partners from './pages/Partners';
import Careers from './pages/Careers';
import FAQ from './pages/FAQ';
import Testimonials from './pages/Testimonials';
import Services from './pages/Services';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import UserDashboard from './pages/user/UserDashboard';
import BookingHistory from './pages/user/BookingHistory';
import Wishlist from './pages/user/Wishlist';
import Checkout from './pages/payment/Checkout';
import { TestimonialModule, StatsModule, OfferModule, SiteSettingsModule } from './pages/admin/Modules';
import SiteSettingsPage from './pages/admin/SiteSettings';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';

// Admin routes
import AdminLogin from './pages/admin/Login';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import Dashboard from './pages/admin/Dashboard';
import PaymentSettings from './pages/admin/PaymentSettings';
import CrudModule from './components/admin/CrudModule';
import { 
  PackagesModule, CategoriesModule, DestinationsModule, HotelsModule, 
  UsersModule, BookingsModule, BlogsModule, CountriesModule, StatesModule, 
  CitiesModule, HotelRoomsModule, VehiclesModule, GuidesModule, PaymentsModule, 
  CouponsModule, GalleryModule, TestimonialsModule, FaqsModule, MessagesModule, 
  SettingsModule, BannersModule, FlightsModule
} from './pages/admin/Modules';

const UserProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  
  return children;
};
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
        {/* Website Routes */}
        <Route path="/" element={<Layout />}>
          <Route path="" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="partners" element={<Partners />} />
          <Route path="careers" element={<Careers />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="packages" element={<TourPackages />} />
          <Route path="packages/:id" element={<PackageDetails />} />
          <Route path="build-package" element={<BuildPackage />} />
          <Route path="flights" element={<Flights />} />
          <Route path="trains" element={<Trains />} />
          <Route path="cabs" element={<Cabs />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="hotels" element={<Hotels />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="dashboard" element={<UserDashboard />} />
         <Route path="bookings" element={<BookingHistory />} />
         <Route path="wishlist" element={<Wishlist />} />
          <Route path="checkout" element={<UserProtectedRoute><Checkout /></UserProtectedRoute>} />
          <Route path="payment/success" element={<PaymentSuccess />} />
          <Route path="payment/failed" element={<PaymentFailed />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route path="" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="packages" element={<PackagesModule />} />
            <Route path="categories" element={<CategoriesModule />} />
            <Route path="destinations" element={<DestinationsModule />} />
            <Route path="countries" element={<CountriesModule />} />
            <Route path="states" element={<StatesModule />} />
            <Route path="cities" element={<CitiesModule />} />
            <Route path="hotels" element={<HotelsModule />} />
            <Route path="hotel-rooms" element={<HotelRoomsModule />} />
            <Route path="vehicles" element={<VehiclesModule />} />
            <Route path="flights" element={<FlightsModule />} />
            <Route path="guides" element={<GuidesModule />} />
            <Route path="users" element={<UsersModule />} />
            <Route path="bookings" element={<BookingsModule />} />
            <Route path="payments" element={<PaymentsModule />} />
            <Route path="coupons" element={<CouponsModule />} />
            <Route path="blogs" element={<BlogsModule />} />
            <Route path="gallery" element={<GalleryModule />} />
            <Route path="faqs" element={<FaqsModule />} />
            <Route path="messages" element={<MessagesModule />} />
            <Route path="banners" element={<BannersModule />} />
            <Route path="settings" element={<SettingsModule />} />
            <Route path="payment-settings" element={<PaymentSettings />} />
           <Route path="testimonials" element={<CrudModule {...TestimonialModule} />} />
<Route path="stats" element={<CrudModule {...StatsModule} />} />
<Route path="offers" element={<CrudModule {...OfferModule} />} />
<Route path="site-settings" element={<SiteSettingsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;