const sequelize = require('../config/database');
const User = require('./User');
const Biodata = require('./Biodata');
const Stage = require('./Stage');
const UserStage = require('./UserStage');
const Task = require('./Task');
const TaskSubmission = require('./TaskSubmission');

// Relasi User - Biodata (1 to 1)
User.hasOne(Biodata, { foreignKey: 'user_id' });
Biodata.belongsTo(User, { foreignKey: 'user_id' });

// Relasi User - UserStage (1 to Many)
User.hasMany(UserStage, { foreignKey: 'user_id' });
UserStage.belongsTo(User, { foreignKey: 'user_id' });

// Relasi Stage - UserStage (1 to Many)
Stage.hasMany(UserStage, { foreignKey: 'stage_id' });
UserStage.belongsTo(Stage, { foreignKey: 'stage_id' });

// Relasi Stage - Task (1 to Many)
Stage.hasMany(Task, { foreignKey: 'stage_id' });
Task.belongsTo(Stage, { foreignKey: 'stage_id' });

// Relasi Task - TaskSubmission (1 to Many)
Task.hasMany(TaskSubmission, { foreignKey: 'task_id' });
TaskSubmission.belongsTo(Task, { foreignKey: 'task_id' });

// Relasi User - TaskSubmission (1 to Many)
User.hasMany(TaskSubmission, { foreignKey: 'user_id' });
TaskSubmission.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  sequelize,
  User,
  Biodata,
  Stage,
  UserStage,
  Task,
  TaskSubmission
};
