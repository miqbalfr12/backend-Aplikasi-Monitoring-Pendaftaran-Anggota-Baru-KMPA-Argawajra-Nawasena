const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Biodata = sequelize.define('Biodata', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  full_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  nim: {
    type: DataTypes.STRING,
    unique: true,
  },
  phone_number: {
    type: DataTypes.STRING,
  },
  address: {
    type: DataTypes.TEXT,
  },
}, {
  timestamps: true,
  tableName: 'biodatas',
});

module.exports = Biodata;
