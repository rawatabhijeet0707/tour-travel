const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Package = require('../models/Package');
const Category = require('../models/Category');
const Destination = require('../models/Destination');
const Country = require('../models/Country');
const User = require('../models/User');
const Blog = require('../models/Blog');
const Gallery = require('../models/Gallery');
const Hotel = require('../models/Hotel');
const HotelRoom = require('../models/HotelRoom');
const Flight = require('../models/Flight');
const Train = require('../models/Train');
const Cab = require('../models/Cab');
const Booking = require('../models/Booking');
const Wishlist = require('../models/Wishlist');
const Message = require('../models/Message');
const Testimonial = require('../models/Testimonial');
const Stats = require('../models/Stats');
const Offer = require('../models/Offer');
const SiteSettings = require('../models/SiteSettings');
// User Registration
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phone: phone || null,
      role: 'user'
    });
    
    // Generate token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret123',
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
});

// User Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Generate token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret123',
      { expiresIn: '7d' }
    );
    
    res.json({
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
});
// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    const user = await User.findByPk(decoded.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user profile
router.put('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    const user = await User.findByPk(decoded.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const { firstName, lastName, email, phone } = req.body;
    
    await user.update({
      firstName: firstName || user.firstName,
      lastName: lastName || user.lastName,
      email: email || user.email,
      phone: phone || user.phone
    });
    
    res.json({
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
// Set up associations
Booking.belongsTo(Package, { foreignKey: 'packageId' });
Wishlist.belongsTo(Package, { foreignKey: 'packageId' });

// Razorpay payment endpoints
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Cart = require('../models/Cart');

router.post('/payments/razorpay/create-order', async (req, res) => {
  try {
    const { amount, currency } = req.body;
    
    // Check if Razorpay credentials are configured
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET ||
        process.env.RAZORPAY_KEY_ID === 'rzp_test_YOUR_KEY_HERE' ||
        process.env.RAZORPAY_KEY_SECRET === 'YOUR_SECRET_HERE') {
      return res.status(400).json({ 
        message: 'Razorpay credentials not configured. Please add your Razorpay API keys in .env file.',
        error: 'INVALID_CREDENTIALS'
      });
    }
    
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
    
    const options = {
      amount: amount,
      currency: currency || 'INR',
      receipt: `receipt_${Date.now()}`
    };
    
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Razorpay error:', error);
    res.status(500).json({ message: 'Payment order creation failed', error: error.message });
  }
});

// Create order from cart
router.post('/payments/razorpay/create-cart-order', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    
    // Get cart items for user
    const cartItems = await Cart.findAll({
      where: { userId: decoded.id, status: 'active' }
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Calculate total amount
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Check if Razorpay credentials are configured
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET ||
        process.env.RAZORPAY_KEY_ID === 'rzp_test_YOUR_KEY_HERE' ||
        process.env.RAZORPAY_KEY_SECRET === 'YOUR_SECRET_HERE') {
      return res.status(400).json({ 
        message: 'Razorpay credentials not configured. Please add your Razorpay API keys in .env file.',
        error: 'INVALID_CREDENTIALS'
      });
    }
    
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
    
    const options = {
      amount: totalAmount * 100, // Razorpay expects amount in paise
      currency: 'INR',
      receipt: `cart_${decoded.id}_${Date.now()}`
    };
    
    const order = await razorpay.orders.create(options);
    
    // Store cart items in order notes for processing after payment
    res.json({ 
      ...order, 
      cartItems: cartItems.map(item => ({
        id: item.id,
        itemType: item.itemType,
        itemId: item.itemId,
        quantity: item.quantity,
        checkInDate: item.checkInDate,
        checkOutDate: item.checkOutDate,
        pickupTime: item.pickupTime,
        price: item.price
      }))
    });
  } catch (error) {
    console.error('Cart order creation error:', error);
    res.status(500).json({ message: 'Cart order creation failed', error: error.message });
  }
});

// Process cart payment and create multiple bookings
router.post('/payments/process-cart-payment', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    const { paymentId, orderId, cartItems } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: 'No cart items provided' });
    }

    // Create multiple bookings with the same paymentId
    const bookings = [];
    for (const item of cartItems) {
      let bookingData = {
        userId: decoded.id,
        totalAmount: item.price * item.quantity,
        status: 'confirmed',
        paymentId: paymentId,
        paymentMethod: 'razorpay',
        bookingDate: new Date()
      };

      // Set specific fields based on item type
      if (item.itemType === 'flight') {
        bookingData.flightId = item.itemId;
      } else if (item.itemType === 'hotel') {
        bookingData.hotelId = item.itemId;
        bookingData.checkInDate = item.checkInDate;
        bookingData.checkOutDate = item.checkOutDate;
      } else if (item.itemType === 'cab') {
        bookingData.cabId = item.itemId;
        bookingData.pickupTime = item.pickupTime;
      }

      const booking = await Booking.create(bookingData);
      bookings.push(booking);

      // Decrease available seats/rooms
      if (item.itemType === 'flight') {
        const flight = await Flight.findByPk(item.itemId);
        if (flight) {
          await flight.decrement('seatsAvailable', { by: item.quantity });
        }
      } else if (item.itemType === 'train') {
        const train = await Train.findByPk(item.itemId);
        if (train) {
          await train.decrement('seatsAvailable', { by: item.quantity });
        }
      }
    }

    // Clear the cart
    await Cart.update(
      { status: 'processed' },
      { where: { userId: decoded.id, status: 'active' } }
    );

    res.json({ 
      message: 'Payment processed successfully', 
      bookings,
      paymentId 
    });
  } catch (error) {
    console.error('Cart payment processing error:', error);
    res.status(500).json({ message: 'Payment processing failed', error: error.message });
  }
});

// Razorpay webhook endpoint
router.post('/payments/webhook', async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || '';
    const signature = req.headers['x-razorpay-signature'];
    
    if (!signature) {
      return res.status(400).json({ message: 'Missing signature' });
    }
    
    const body = JSON.stringify(req.body);
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex');
    
    if (signature !== expectedSignature) {
      return res.status(400).json({ message: 'Invalid signature' });
    }
    
    const event = req.body.event;
    const payload = req.body.payload.payment.entity;
    
    if (event === 'payment.captured') {
      // Update booking status to confirmed
      await Booking.update(
        { 
          status: 'confirmed',
          paymentId: payload.id
        },
        { 
          where: { 
            paymentId: payload.order_id 
          } 
        }
      );
      console.log('Payment captured and booking confirmed:', payload.id);
    } else if (event === 'payment.failed') {
      // Update booking status to failed
      await Booking.update(
        { status: 'failed' },
        { 
          where: { 
            paymentId: payload.order_id 
          } 
        }
      );
      console.log('Payment failed:', payload.id);
    }
    
    res.json({ status: 'ok' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ message: 'Webhook processing failed', error: error.message });
  }
});

// Razorpay refund endpoint (admin only)
router.post('/payments/refund', async (req, res) => {
  try {
    const { paymentId, amount } = req.body;
    
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(400).json({ message: 'Razorpay credentials not configured' });
    }
    
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
    
    const refundOptions = {
      amount: amount ? amount * 100 : undefined
    };
    
    const refund = await razorpay.payments.refund(paymentId, refundOptions);
    
    // Update booking status to refunded
    await Booking.update(
      { status: 'refunded' },
      { where: { paymentId: paymentId } }
    );
    
    res.json({ message: 'Refund processed successfully', data: refund });
  } catch (error) {
    console.error('Refund error:', error);
    res.status(500).json({ message: 'Refund failed', error: error.message });
  }
});

// Create booking
router.post('/bookings', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    
    const { 
      packageId, 
      flightId, 
      hotelId, 
      hotelRoomId, 
      trainId,
      cabId,
      checkInDate, 
      checkOutDate, 
      totalAmount,
      status,
      paymentId,
      paymentMethod
    } = req.body;
    
    const booking = await Booking.create({
      userId: decoded.id,
      packageId: packageId || null,
      flightId: flightId || null,
      hotelId: hotelId || null,
      hotelRoomId: hotelRoomId || null,
      trainId: trainId || null,
      cabId: cabId || null,
      checkInDate: checkInDate || null,
      checkOutDate: checkOutDate || null,
      bookingDate: new Date(),
      totalAmount: totalAmount || 0,
      status: status || 'confirmed',
      paymentId: paymentId || null,
      paymentMethod: paymentMethod || null
    });
    
    res.status(201).json({ message: 'Booking created successfully', data: booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
// Get user bookings
router.get('/bookings', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    
    const bookings = await Booking.findAll({
      where: { userId: decoded.id },
      include: [
        { model: Package },
        { model: Flight },
        { model: Hotel },
        { model: HotelRoom },
        { model: Train },
        { model: Cab }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json({ data: bookings });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel booking
router.post('/bookings/:id/cancel', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Verify the booking belongs to the user
    if (booking.userId !== decoded.id) {
      return res.status(403).json({ message: 'You can only cancel your own bookings' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    // Update booking status to cancelled
    await booking.update({ status: 'cancelled' });

    // Release seats/rooms based on booking type
    if (booking.flightId) {
      const flight = await Flight.findByPk(booking.flightId);
      if (flight) {
        await flight.increment('seatsAvailable', { by: 1 });
      }
    }

    if (booking.trainId) {
      const train = await Train.findByPk(booking.trainId);
      if (train) {
        await train.increment('seatsAvailable', { by: 1 });
      }
    }

    if (booking.hotelRoomId) {
      const room = await HotelRoom.findByPk(booking.hotelRoomId);
      if (room) {
        // For hotel rooms, we might want to track availability differently
        // For now, we'll just update the booking status
      }
    }

    res.json({ message: 'Booking cancelled successfully', data: booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user wishlist
router.get('/wishlist', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    
    const wishlist = await Wishlist.findAll({
      where: { userId: decoded.id },
      include: [{ 
        model: Package,
        required: true
      }],
      order: [['createdAt', 'DESC']]
    });
    
    // Format the response to ensure package data is properly nested
    const formattedWishlist = wishlist.map(item => ({
      id: item.id,
      userId: item.userId,
      packageId: item.packageId,
      createdAt: item.createdAt,
      package: item.Package ? {
        id: item.Package.id,
        title: item.Package.title,
        description: item.Package.description,
        price: item.Package.price,
        duration: item.Package.duration,
        destination: item.Package.destination,
        image: item.Package.image
      } : null
    }));
    
    res.json({ data: formattedWishlist });
  } catch (error) {
    console.error('Wishlist error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add to wishlist
router.post('/wishlist', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    const { packageId } = req.body;
    
    // Check if already in wishlist
    const existing = await Wishlist.findOne({
      where: { userId: decoded.id, packageId }
    });
    
    if (existing) {
      return res.status(400).json({ message: 'Already in wishlist' });
    }
    
    const wishlistItem = await Wishlist.create({
      userId: decoded.id,
      packageId
    });
    
    res.status(201).json({ message: 'Added to wishlist', data: wishlistItem });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Remove from wishlist
router.delete('/wishlist/:packageId', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    
    await Wishlist.destroy({
      where: { userId: decoded.id, packageId: req.params.packageId }
    });
    
    res.json({ message: 'Removed from wishlist' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


router.get('/packages', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search;
    const minPrice = parseInt(req.query.minPrice);
    const maxPrice = parseInt(req.query.maxPrice);
    const durationStr = req.query.duration; 
    const sort = req.query.sort;
    const { Op } = require('sequelize');

    const where = {};
    if (search) {
      where['title'] = { [Op.like]: '%' + search + '%' };
    }
    
    if (!isNaN(minPrice) || !isNaN(maxPrice)) {
      where['price'] = {};
      if (!isNaN(minPrice)) where['price'][Op.gte] = minPrice;
      if (!isNaN(maxPrice)) where['price'][Op.lte] = maxPrice;
    }

    if (durationStr) {
      const durations = durationStr.split(',');
      const durationConditions = [];
      durations.forEach(d => {
        if (d === '1-3') durationConditions.push({ [Op.between]: [1, 3] });
        else if (d === '4-7') durationConditions.push({ [Op.between]: [4, 7] });
        else if (d === '8+') durationConditions.push({ [Op.gte]: 8 });
      });
      if (durationConditions.length > 0) {
        where['duration'] = { [Op.or]: durationConditions };
      }
    }

    let order = [['createdAt', 'DESC']];
    if (sort === 'price_low') {
      order = [['price', 'ASC']];
    } else if (sort === 'price_high') {
      order = [['price', 'DESC']];
    }

    const { count, rows } = await Package.findAndCountAll({
      where,
      limit,
      offset,
      order
    });

    res.json({
      total: count,
      pages: Math.ceil(count / limit),
      currentPage: page,
      data: rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single package (public)
router.get('/packages/:id', async (req, res) => {
  try {
    const pkg = await Package.findByPk(req.params.id);
    if (!pkg) return res.status(404).json({ message: 'Not found' });
    res.json(pkg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all categories (public)
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json({ data: categories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all destinations (public)
router.get('/destinations', async (req, res) => {
  try {
    const destinations = await Destination.findAll();
    res.json({ data: destinations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all countries (public)
router.get('/countries', async (req, res) => {
  try {
    const countries = await Country.findAll();
    res.json({ data: countries });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all blogs (public)
router.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ data: blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single blog (public)
router.get('/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Not found' });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all gallery (public)
router.get('/gallery', async (req, res) => {
  try {
    const gallery = await Gallery.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ data: gallery });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all hotels (public)
router.get('/hotels', async (req, res) => {
  try {
    const hotels = await Hotel.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ data: hotels });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all flights (public)
router.get('/flights', async (req, res) => {
  try {
    const { origin, destination } = req.query;
    const where = {};
    if (origin) where.origin = origin;
    if (destination) where.destination = destination;
    
    const flights = await Flight.findAll({
      where,
      order: [['departureTime', 'ASC']]
    });
    res.json({ data: flights });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single flight (public)
router.get('/flights/:id', async (req, res) => {
  try {
    const flight = await Flight.findByPk(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Not found' });
    res.json(flight);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all trains (public)
router.get('/trains', async (req, res) => {
  try {
    const trainController = require('../controllers/TrainController');
    return trainController.getAll(req, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single train (public)
router.get('/trains/:id', async (req, res) => {
  try {
    const trainController = require('../controllers/TrainController');
    return trainController.getById(req, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all cabs (public)
router.get('/cabs', async (req, res) => {
  try {
    const cabController = require('../controllers/CabController');
    return cabController.getAll(req, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single cab (public)
router.get('/cabs/:id', async (req, res) => {
  try {
    const cabController = require('../controllers/CabController');
    return cabController.getById(req, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single hotel (public)
router.get('/hotels/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findByPk(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Not found' });
    res.json(hotel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get hotel rooms for a hotel
router.get('/hotels/:id/rooms', async (req, res) => {
  try {
    const HotelRoom = require('../models/HotelRoom');
    const rooms = await HotelRoom.findAll({
      where: { hotelId: req.params.id }
    });
    res.json({ data: rooms });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Submit contact message (public)
router.post('/messages', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    const newMessage = await Message.create({
      name,
      email,
      subject,
      message
    });
    
    res.status(201).json({ 
      message: 'Message sent successfully',
      data: newMessage 
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message', error: error.message });
  }
});
// Get testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = await Testimonial.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ data: testimonials });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get stats
router.get('/stats', async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) {
      stats = await Stats.create({ travelers: 10000, destinations: 50, tours: 100, years: 5 });
    }
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get active offers
router.get('/offers', async (req, res) => {
  try {
    const offers = await Offer.findAll({ where: { active: true }, order: [['createdAt', 'DESC']] });
    res.json({ data: offers });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get site settings
router.get('/site-settings', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create({
        companyName: 'Tour Travel',
        email: 'info@tourtravel.com',
        phone: '+91 9876543210',
        address: '123 Travel Street, India'
      });
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all flights
router.get('/flights', async (req, res) => {
  try {
    const data = await Flight.findAll({ where: { status: 'active' }, order: [['departureTime', 'ASC']] });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all vehicles
router.get('/vehicles', async (req, res) => {
  try {
    const data = await Vehicle.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all tour guides
router.get('/tour-guides', async (req, res) => {
  try {
    const data = await TourGuide.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get active coupons
router.get('/coupons', async (req, res) => {
  try {
    const data = await Coupon.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get hotels
router.get('/hotels', async (req, res) => {
  try {
    const data = await Hotel.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;