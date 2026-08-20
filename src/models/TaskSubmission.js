const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TaskSubmission = sequelize.define('TaskSubmission', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  task_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  file_url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED'),
    defaultValue: 'PENDING',
  },
  admin_notes: {
    type: DataTypes.TEXT,
  },
  validated_at: {
    type: DataTypes.DATE,
  },
}, {
  timestamps: true,
  createdAt: 'submitted_at',
  updatedAt: false,
  tableName: 'task_submissions',
});

module.exports = TaskSubmission;
