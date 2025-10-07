/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Model, DataTypes, Optional } from 'sequelize';
import { DatabaseHandler } from '../../config/db';

interface RegisteredWalletAttributes {
	wallet_id: string;
	wallet_address?: string;
	chain: string;
	is_active: boolean;
	created_at?: Date;
	updated_at?: Date;
}

type RegisteredWalletCreationAttributes = Optional<
	RegisteredWalletAttributes,
	'wallet_id' | 'wallet_address' | 'created_at' | 'updated_at'
>;

class RegisteredWallet
	extends Model<RegisteredWalletAttributes, RegisteredWalletCreationAttributes>
	implements RegisteredWalletAttributes
{
	public wallet_id!: string;
	public wallet_address?: string;
	public chain!: string;
	public is_active!: boolean;
	public created_at?: Date;
	public updated_at?: Date;
}

RegisteredWallet.init(
	{
		wallet_id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		wallet_address: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		chain: {
			type: DataTypes.UUID,
			allowNull: false,
			references: {
				model: 'registered_blockchain',
				key: 'chain_id',
			},
		},
		is_active: {
			type: DataTypes.BOOLEAN,
			allowNull: false,
			defaultValue: true,
		},
		created_at: {
			type: DataTypes.DATE,
			allowNull: true,
			defaultValue: DataTypes.NOW,
		},
		updated_at: {
			type: DataTypes.DATE,
			allowNull: true,
			defaultValue: DataTypes.NOW,
		},
	},
	{
		sequelize: DatabaseHandler.getInstance(),
		tableName: 'registered_wallets',
		timestamps: true,
		underscored: true,
	},
);

export { RegisteredWallet };
