
    'use strict';
    module.exports = {
      up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('task_submissions', {
          id: {
            allowNull: false,
            primaryKey: true,
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4
          },
          task_id: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
              model: 'tasks',
              key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
          },
          user_id: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
              model: 'users',
              key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
          },
          file_url: {
            type: Sequelize.STRING,
            allowNull: false
          },
          status: {
            type: Sequelize.ENUM('PENDING', 'APPROVED', 'REJECTED'),
            defaultValue: 'PENDING'
          },
          admin_notes: {
            type: Sequelize.TEXT
          },
          validated_at: {
            type: Sequelize.DATE
          },
          submitted_at: {
            allowNull: false,
            type: Sequelize.DATE
          }
        });
      },
      down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('task_submissions');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_task_submissions_status";');
      }
    };
  