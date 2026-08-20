
    'use strict';
    module.exports = {
      up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('user_stages', {
          id: {
            allowNull: false,
            primaryKey: true,
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4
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
          stage_id: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
              model: 'stages',
              key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
          },
          status: {
            type: Sequelize.ENUM('ONGOING', 'PASSED', 'FAILED'),
            defaultValue: 'ONGOING'
          },
          notes: {
            type: Sequelize.TEXT
          },
          createdAt: {
            allowNull: false,
            type: Sequelize.DATE
          },
          updatedAt: {
            allowNull: false,
            type: Sequelize.DATE
          }
        });
      },
      down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('user_stages');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_user_stages_status";');
      }
    };
  