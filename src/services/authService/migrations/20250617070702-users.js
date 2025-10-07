'use strict';
module.exports = {
	up: async (queryInterface, Sequelize) => {
		await queryInterface.createTable('users', {
			users_id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.literal('uuid_generate_v4()'),
				primaryKey: true,
			},
			did: {
				type: Sequelize.STRING(150),
				unique: false,
				comment: 'KILT DID (did:kilt:...)',
			},
			web3_name: {
				type: Sequelize.STRING(32),
				unique: false,
			},
			email: {
				type: Sequelize.STRING(100),
				unique: true,
			},
			wallet: {
				type: Sequelize.UUID,
				allowNull: false,
				references: {
					model: 'registered_wallets',
					key: 'wallet_id',
				},
			},
			profile_picture: {
				type: Sequelize.STRING(255),
			},
			is_active: {
				type: Sequelize.BOOLEAN,
				defaultValue: true,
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
			},
			user_type: {
				type: Sequelize.UUID,
				allowNull: false,
				references: {
					model: 'user_type',
					key: 'user_type_id',
				},
			},
		});
	},

	down: async (queryInterface, Sequelize) => {
		await queryInterface.dropTable('users');
	},
};
