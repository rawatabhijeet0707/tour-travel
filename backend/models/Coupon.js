const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Coupon = sequelize.define('Coupon', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  code: {
    type: DataTypes.STRING,
    allowNull: true
  },
  discountPercentage: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  validUntil: {
    type: DataTypes.DATE,
    allowNull: true
  }
});

module.exports = Coupon;
