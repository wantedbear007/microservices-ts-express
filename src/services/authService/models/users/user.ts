/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Model, DataTypes, Optional } from 'sequelize';
import { DatabaseHandler } from '../../config/db';

interface UserAttributes {
	users_id: string;
	did: string;
	web3_name: string;
	email?: string;
	wallet: string;
	profile_picture?: string;
	is_active: boolean;
	created_at?: Date;
	updated_at?: Date;
	last_login?: Date;
	user_type: string;
}

type UserCreationAttributes = Optional<
	UserAttributes,
	| 'users_id'
	| 'email'
	| 'profile_picture'
	| 'created_at'
	| 'updated_at'
	| 'last_login'
>;

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
	public users_id!: string;
	public did!: string;
	public web3_name!: string;
	public email?: string;
	public wallet!: string;
	public profile_picture?: string;
	public is_active!: boolean;
	public created_at?: Date;
	public updated_at?: Date;
	public last_login?: Date;
	public user_type!: string;
}

User.init(
	{
		users_id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		did: {
			type: DataTypes.STRING(150),
			allowNull: false, 
			unique: true,
			comment: 'KILT DID (did:kilt:...)',
		},
		web3_name: {
			type: DataTypes.STRING(32),
			allowNull: false, 
			unique: true,
		},
		email: {
			type: DataTypes.STRING(100),
			allowNull: true,
			unique: true,
		},
		wallet: {
			type: DataTypes.UUID,
			allowNull: false, // ✅ Required
			references: {
				model: 'registered_wallets',
				key: 'wallet_id',
			},
		},
		profile_picture: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		is_active: {
			type: DataTypes.BOOLEAN,
			defaultValue: true,
		},
		created_at: {
			type: DataTypes.DATE,
			defaultValue: DataTypes.NOW,
		},
		updated_at: {
			type: DataTypes.DATE,
			defaultValue: DataTypes.NOW,
		},
		last_login: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		user_type: {
			type: DataTypes.UUID,
			allowNull: false, 
			references: {
				model: 'user_type',
				key: 'user_type_id',
			},
		},
	},
	{
		sequelize: DatabaseHandler.getInstance(),
		tableName: 'users',
		timestamps: false,
		underscored: true,
	},
);
