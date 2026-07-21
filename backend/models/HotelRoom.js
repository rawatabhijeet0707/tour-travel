const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const HotelRoom = sequelize.define('HotelRoom', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  roomType: {
    type: DataTypes.STRING,
    allowNull: true
  },
  pricePerNight: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  hotelId: {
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

module.exports = HotelRoom;
