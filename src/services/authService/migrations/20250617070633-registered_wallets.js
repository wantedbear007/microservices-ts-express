'use strict';
module.exports = {
	up: async (queryInterface, Sequelize) => {
		await queryInterface.createTable('registered_wallets', {
			wallet_id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.literal('uuid_generate_v4()'),
				primaryKey: true,
			},
			wallet_address: {
				type: Sequelize.STRING(255),
			},
			chain: {
				type: Sequelize.UUID,
				references: {
					model: 'registered_blockchain',
					key: 'chain_id',
				},
			},
			is_active: {
				type: Sequelize.BOOLEAN,
				defaultValue: true,
			},
			created_at: {
				type: Sequelize.DATE,
			},
			updated_at: {
				type: Sequelize.DATE,
			},
		});
	},

	down: async (queryInterface, Sequelize) => {
		await queryInterface.dropTable('registered_wallets');
	},
};
