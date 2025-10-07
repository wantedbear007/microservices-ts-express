/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Model, DataTypes, Optional } from 'sequelize';
import { DatabaseHandler } from '../../config/db';

interface SocialSessionAttributes {
	social_sessions_id: string;
	social_handle_id: string;
	access_token: string;
	refresh_token: string;
	expires_at?: Date;
	created_at?: Date;
	last_used_at?: Date;
	valid: boolean;
}

type SocialSessionCreationAttributes = Optional<
	SocialSessionAttributes,
	'social_sessions_id' | 'expires_at' | 'created_at' | 'last_used_at' | 'valid'
>;

export class SocialSession
	extends Model<SocialSessionAttributes, SocialSessionCreationAttributes>
	implements SocialSessionAttributes
{
	public social_sessions_id!: string;
	public social_handle_id!: string;
	public access_token!: string;
	public refresh_token!: string;
	public expires_at?: Date;
	public created_at?: Date;
	public last_used_at?: Date;
	public valid!: boolean;
}

SocialSession.init(
	{
		social_sessions_id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		social_handle_id: {
			type: DataTypes.UUID,
			allowNull: false,
			references: {
				model: 'user_social_handle',
				key: 'user_social_handle_id',
			},
		},
		access_token: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		refresh_token: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		expires_at: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		created_at: {
			type: DataTypes.DATE,
			defaultValue: DataTypes.NOW,
		},
		last_used_at: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		valid: {
			type: DataTypes.BOOLEAN,
			defaultValue: true,
		},
	},
	{
		sequelize: DatabaseHandler.getInstance(),
		tableName: 'social_sessions',
		timestamps: true,
		underscored: true,
	},
);
