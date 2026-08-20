
    'use strict';
    module.exports = {
      up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('stages', {
          id: {
            allowNull: false,
            primaryKey: true,
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4
          },
          name: {
            type: Sequelize.STRING,
            allowNull: false
          },
          order_num: {
            type: Sequelize.INTEGER,
            allowNull: false
          },
          description: {
            type: Sequelize.TEXT
          }
        });
      },
      down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('stages');
      }
    };
  