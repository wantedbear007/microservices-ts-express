/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

// src/models/user_type.ts

import { Model, DataTypes, Optional } from 'sequelize';
import { DatabaseHandler } from '../../config';

interface UserTypeAttributes {
	user_type_id: string;
	user_type?: string;
	access_level?: string;
}

type UserTypeCreationAttributes = Optional<
	UserTypeAttributes,
	'user_type_id' | 'user_type' | 'access_level'
>;

export class UserType
	extends Model<UserTypeAttributes, UserTypeCreationAttributes>
	implements UserTypeAttributes
{
	public user_type_id!: string;
	public user_type?: string;
	public access_level?: string;
}

UserType.init(
	{
		user_type_id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		user_type: {
			type: DataTypes.STRING(50),
			allowNull: true,
		},
		access_level: {
			type: DataTypes.STRING(50),
			allowNull: true,
		},
	},
	{
		sequelize: DatabaseHandler.getInstance(),

		tableName: 'user_type',
		timestamps: false,
		underscored: true,
	},
);
