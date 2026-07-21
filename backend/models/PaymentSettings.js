const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PaymentSettings = sequelize.define('PaymentSettings', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  razorpayKeyId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  razorpayKeySecret: {
    type: DataTypes.STRING,
    allowNull: true
  },
  razorpayMode: {
    type: DataTypes.ENUM('test', 'live'),
    defaultValue: 'test'
  },
  payuMerchantKey: {
    type: DataTypes.STRING,
    allowNull: true
  },
  payuSalt: {
    type: DataTypes.STRING,
    allowNull: true
  },
  payuMode: {
    type: DataTypes.ENUM('test', 'live'),
    defaultValue: 'test'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

module.exports = PaymentSettings;