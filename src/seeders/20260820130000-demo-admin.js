'use strict';
const bcrypt = require('bcrypt');
const crypto = require('crypto');

module.exports = {
  async up (queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password', 10);
    return queryInterface.bulkInsert('users', [{
      id: crypto.randomUUID(),
      email: 'admin@kmpa.com',
      password_hash: hashedPassword,
      role: 'ADMIN',
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('users', { email: 'admin@kmpa.com' }, {});
  }
};
