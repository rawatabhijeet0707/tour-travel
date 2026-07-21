const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Wishlist = sequelize.define('Wishlist', {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  packageId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});
const Package = require('./Package');
Wishlist.belongsTo(Package, { foreignKey: 'packageId' });
module.exports = Wishlist;