const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Testimonial = sequelize.define('Testimonial', {
  name: { type: DataTypes.STRING, allowNull: false },
  image: { type: DataTypes.STRING, allowNull: true },
  rating: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 5 },
  review: { type: DataTypes.TEXT, allowNull: false },
  designation: { type: DataTypes.STRING, allowNull: true }
});

module.exports = Testimonial;