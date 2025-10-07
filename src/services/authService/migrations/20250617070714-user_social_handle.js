'use strict';
module.exports = {
	up: async (queryInterface, Sequelize) => {
		await queryInterface.createTable('user_social_handle', {
			user_social_handle_id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.literal('uuid_generate_v4()'),
				primaryKey: true,
			},
			user_id: {
				type: Sequelize.UUID,
				references: {
					model: 'users',
					key: 'users_id',
				},
			},
			provider: {
				type: Sequelize.STRING(30),
				comment: 'google, apple, etc.',
			},
			social_id: {
				type: Sequelize.STRING(100),
				allowNull: false,
				unique: true,
			},
			email: {
				type: Sequelize.STRING(100),
			},
			display_name: {
				type: Sequelize.STRING(100),
			},
			profile_picture: {
				type: Sequelize.STRING,
			},
			created_at: {
				type: Sequelize.DATE,
				defaultValue: Sequelize.literal('now()'),
			},
			updated_at: {
				type: Sequelize.DATE,
				defaultValue: Sequelize.literal('now()'),
			},
			last_login: {
				type: Sequelize.DATE,
				defaultValue: Sequelize.literal('now()'),
			},
		});
	},

	down: async (queryInterface, Sequelize) => {
		await queryInterface.dropTable('user_social_handle');
	},
};
