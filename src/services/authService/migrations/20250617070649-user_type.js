'use strict';
module.exports = {
	up: async (queryInterface, Sequelize) => {
		await queryInterface.createTable('user_type', {
			user_type_id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.literal('uuid_generate_v4()'),
				primaryKey: true,
			},
			user_type: {
				type: Sequelize.STRING(50),
			},
			access_level: {
				type: Sequelize.STRING(50),
			},
		});
	},

	down: async (queryInterface, Sequelize) => {
		await queryInterface.dropTable('user_type');
	},
};
