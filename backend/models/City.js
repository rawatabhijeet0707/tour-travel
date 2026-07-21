const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const City = sequelize.define('City', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  stateId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = City;
