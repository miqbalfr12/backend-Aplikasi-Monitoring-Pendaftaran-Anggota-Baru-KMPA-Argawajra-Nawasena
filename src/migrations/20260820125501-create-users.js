
    'use strict';
    module.exports = {
      up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('users', {
          id: {
            allowNull: false,
            primaryKey: true,
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4
          },
          email: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true
          },
          password_hash: {
            type: Sequelize.STRING,
            allowNull: false
          },
          role: {
            type: Sequelize.ENUM('ADMIN', 'CALON_ANGGOTA'),
            defaultValue: 'CALON_ANGGOTA'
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
        await queryInterface.dropTable('users');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_role";');
      }
    };
  