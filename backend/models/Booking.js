const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Package = require('./Package');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  packageId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  bookingDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: true
  },
  totalAmount: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  flightId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  hotelId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  hotelRoomId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  checkInDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  checkOutDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  paymentId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: true
  },
  trainId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  cabId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
});

Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Booking.belongsTo(Package, { foreignKey: 'packageId' });
const Flight = require('./Flight');
Booking.belongsTo(Flight, { foreignKey: 'flightId' });
const Hotel = require('./Hotel');
const HotelRoom = require('./HotelRoom');
Booking.belongsTo(Hotel, { foreignKey: 'hotelId' });
Booking.belongsTo(HotelRoom, { foreignKey: 'hotelRoomId' });
const Train = require('./Train');
Booking.belongsTo(Train, { foreignKey: 'trainId' });
const Cab = require('./Cab');
Booking.belongsTo(Cab, { foreignKey: 'cabId' });

module.exports = Booking;