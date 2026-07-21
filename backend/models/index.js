const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Import all models
const Package = require('./Package');
const Category = require('./Category');
const Destination = require('./Destination');
const Hotel = require('./Hotel');
const User = require('./User');
const Booking = require('./Booking');
const Blog = require('./Blog');
const Gallery = require('./Gallery');
const Testimonial = require('./Testimonial');
const Stat = require('./Stats');
const Offer = require('./Offer');
const SiteSettings = require('./SiteSettings');
const Flight = require('./Flight');

// Export all models
module.exports = {
  Package,
  Category,
  Destination,
  Hotel,
  User,
  Booking,
  Blog,
  Gallery,
  Testimonial,
  Stat,
  Offer,
  SiteSettings,
  Flight,
  sequelize
};