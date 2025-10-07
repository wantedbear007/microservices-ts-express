'use strict';
module.exports = {
	up: async (queryInterface, Sequelize) => {
		await queryInterface.createTable('social_sessions', {
			social_sessions_id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.literal('uuid_generate_v4()'),
				primaryKey: true,
			},
			social_handle_id: {
				type: Sequelize.UUID,
				references: {
					model: 'user_social_handle',
					key: 'user_social_handle_id',
				},
			},
			access_token: {
				type: Sequelize.TEXT,
			},
			refresh_token: {
				type: Sequelize.TEXT,
			},
			expires_at: {
				type: Sequelize.DATE,
			},
			created_at: {
				type: Sequelize.DATE,
				defaultValue: Sequelize.literal('now()'),
			},
			last_used_at: {
				type: Sequelize.DATE,
			},
			valid: {
				type: Sequelize.BOOLEAN,
				defaultValue: true,
			},
		});
	},

	down: async (queryInterface, Sequelize) => {
		await queryInterface.dropTable('social_sessions');
	},
};
