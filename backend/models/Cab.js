const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cab = sequelize.define('Cab', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cabType: {
    type: DataTypes.STRING,
    allowNull: true
  },
  vehicleModel: {
    type: DataTypes.STRING,
    allowNull: true
  },
  driverName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  driverPhone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  source: {
    type: DataTypes.STRING,
    allowNull: true
  },
  destination: {
    type: DataTypes.STRING,
    allowNull: true
  },
  pickupTime: {
    type: DataTypes.DATE,
    allowNull: true
  },
  dropoffTime: {
    type: DataTypes.DATE,
    allowNull: true
  },
  distance: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  pricePerKm: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  features: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Cab;
