const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserStage = sequelize.define('UserStage', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  stage_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('ONGOING', 'PASSED', 'FAILED'),
    defaultValue: 'ONGOING',
  },
  notes: {
    type: DataTypes.TEXT,
  },
}, {
  timestamps: true,
  tableName: 'user_stages',
});

module.exports = UserStage;
