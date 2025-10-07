/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Model, DataTypes, Optional } from 'sequelize';
import { DatabaseHandler } from '../../config/db';

interface RegisteredBlockchainAttributes {
	chain_id: string;
	chain_name?: string;
	rpc_url_mainnet?: string;
	rpc_url_testnet?: string;
	is_active?: boolean;
	chain_logo?: string;
	created_at?: Date;
	updated_at?: Date;
}

type RegisteredBlockchainCreationAttributes = Optional<
	RegisteredBlockchainAttributes,
	'chain_id' | 'chain_name' | 'is_active' | 'chain_logo' | 'created_at' | 'updated_at'
>;

export class RegisteredBlockchain
	extends Model<RegisteredBlockchainAttributes, RegisteredBlockchainCreationAttributes>
	implements RegisteredBlockchainAttributes
{
	public chain_id!: string;
	public chain_name?: string;
	public rpc_url_mainnet?: string;
	public rpc_url_testnet?: string;
	public is_active?: boolean;
	public chain_logo?: string;
	public created_at?: Date;
	public updated_at?: Date;
}

RegisteredBlockchain.init(
	{
		chain_id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		chain_name: {
			type: DataTypes.STRING(100),
			allowNull: true,
		},
		rpc_url_mainnet: {
			type: DataTypes.STRING,
			allowNull: false,
			validate: {
				isUrl: true,
			},
		},
		rpc_url_testnet: {
			type: DataTypes.STRING,
			allowNull: false,
			validate: {
				isUrl: true,
			},
		},
		is_active: {
			type: DataTypes.BOOLEAN,
			allowNull: true,
		},
		chain_logo: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		created_at: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		updated_at: {
			type: DataTypes.DATE,
			allowNull: true,
		},
	},
	{
		sequelize: DatabaseHandler.getInstance(),
		tableName: 'registered_blockchain',
		timestamps: true,
		underscored: true,
	},
);
