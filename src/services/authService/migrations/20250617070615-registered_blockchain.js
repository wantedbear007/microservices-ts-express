'use strict';
module.exports = {
	up: async (queryInterface, Sequelize) => {
		await queryInterface.createTable('registered_blockchain', {
			chain_id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.literal('uuid_generate_v4()'),
				primaryKey: true,
			},
			chain_name: {
				type: Sequelize.STRING(100),
			},
			rpc_url_mainnet: {
				type: Sequelize.STRING,
				allowNull: false,
			},
			rpc_url_testnet: {
				type: Sequelize.STRING,
				allowNull: false,
			},
			is_active: {
				type: Sequelize.BOOLEAN,
			},
			chain_logo: {
				type: Sequelize.TEXT,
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
		await queryInterface.dropTable('registered_blockchain');
	},
};
