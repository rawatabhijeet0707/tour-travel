const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Stats = sequelize.define('Stats', {
  travelers: { type: DataTypes.INTEGER, defaultValue: 0 },
  destinations: { type: DataTypes.INTEGER, defaultValue: 0 },
  tours: { type: DataTypes.INTEGER, defaultValue: 0 },
  years: { type: DataTypes.INTEGER, defaultValue: 0 }
});

module.exports = Stats;