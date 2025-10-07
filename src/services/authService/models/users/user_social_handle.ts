/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Model, DataTypes, Optional } from 'sequelize';
// import sequelize from '../../config/db';
import { z } from 'zod';
import { DatabaseHandler } from '../../config';
// import { DatabaseHandler } from '../../config';


// const se÷

interface UserSocialHandleAttributes {
	user_social_handle_id: string;
	user_id?: string;
	provider: string;
	social_id: string;
	email?: string;
	display_name?: string;
	profile_picture?: string;
	created_at?: Date;
	updated_at?: Date;
	last_login?: Date;
}

interface UserSocialHandleCreationAttributes
	extends Optional<UserSocialHandleAttributes, 'user_social_handle_id'> {}

export class UserSocialHandle
	extends Model<UserSocialHandleAttributes, UserSocialHandleCreationAttributes>
	implements UserSocialHandleAttributes
{
	public user_social_handle_id!: string;
	public user_id?: string;
	public provider!: string;
	public social_id!: string;
	public email?: string;
	public display_name?: string;
	public profile_picture?: string;
	public readonly created_at!: Date;
	public readonly updated_at!: Date;
	public last_login?: Date;
}

UserSocialHandle.init(
	{
		user_social_handle_id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		user_id: {
			type: DataTypes.UUID,
			allowNull: true,
			references: {
				model: 'users',
				key: 'users_id',
			},
		},
		provider: {
			type: DataTypes.STRING(30),
			allowNull: false,
		},
		social_id: {
			type: DataTypes.STRING(100),
			allowNull: false,
			unique: true,
		},
		email: {
			type: DataTypes.STRING(100),
			allowNull: true,
		},
		display_name: {
			type: DataTypes.STRING(100),
			allowNull: true,
		},
		profile_picture: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		last_login: {
			type: DataTypes.DATE,
			allowNull: true,
		},
	},
	{
		sequelize: DatabaseHandler.getInstance(),
		tableName: 'user_social_handle',
		timestamps: true,
		createdAt: 'created_at',
		updatedAt: 'updated_at',
		indexes: [{ fields: ['social_id'] }, { unique: true, fields: ['provider', 'social_id'] }],
	},
);

export const userSocialHandleSchema = z.object({
	provider: z.string().min(1, 'Provider is required'),
	social_id: z.string().min(1, 'Social ID is required'),
	email: z.string().email().optional(),
	display_name: z.string().optional(),
	profile_picture: z.string().url('Invalid URL').optional(),
});
