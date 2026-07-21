const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const sequelize = require('./config/database');
const Testimonial = require('./models/Testimonial');
const Stats = require('./models/Stats');
const Offer = require('./models/Offer');
const SiteSettings = require('./models/SiteSettings');
const Cart = require('./models/Cart');
const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'https://tour-travel-frontend.netlify.app',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('public/uploads'));

const setupSwagger = require('./config/swagger');
setupSwagger(app);

// Routes setup
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const flightRoutes = require('./routes/flightRoutes');
const trainRoutes = require('./routes/trainRoutes');
const cabRoutes = require('./routes/cabRoutes');
const tourguideRoutes = require('./routes/tourguideRoutes');
const countryRoutes = require('./routes/countryRoutes');
const stateRoutes = require('./routes/stateRoutes');
const cityRoutes = require('./routes/cityRoutes');
const hotelRoomRoutes = require('./routes/hotelRoomRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const adminPaymentRoutes = require('./routes/adminPaymentRoutes');
const messageRoutes = require('./routes/messageRoutes');
const bannerRoutes = require('./routes/bannerRoutes');
const publicRoutes = require('./routes/publicRoutes');
const paymentSettingsRoutes = require('./routes/paymentSettingsRoutes');
const cartRoutes = require('./routes/cartRoutes');
const couponRoutes = require('./routes/couponRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const { updateBookingStatuses } = require('./jobs/bookingStatusJob');

// Mount routes
app.use('/api/admin', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/users', userRoutes);
app.use('/api/admin/vehicles', vehicleRoutes);
app.use('/api/admin/flights', flightRoutes);
app.use('/api/admin/trains', trainRoutes);
app.use('/api/admin/cabs', cabRoutes);
app.use('/api/admin/tourguides', tourguideRoutes);
app.use('/api/admin/countries', countryRoutes);
app.use('/api/admin/states', stateRoutes);
app.use('/api/admin/cities', cityRoutes);
app.use('/api/admin/hotel-rooms', hotelRoomRoutes);
app.use('/api/admin/payments', adminPaymentRoutes);
app.use('/api/admin/messages', messageRoutes);
app.use('/api/admin/banners', bannerRoutes);
app.use('/api/admin/coupons', couponRoutes);
app.use('/api/admin/bookings', bookingRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/public/cart', cartRoutes);
app.use('/api/admin/payment-settings', paymentSettingsRoutes);
app.use('/api/payment', paymentRoutes);

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced successfully');
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    // Start the cron job for booking status updates
    updateBookingStatuses();
  });
}).catch(err => {
  console.error('Failed to sync database', err);
});