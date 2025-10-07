/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { User } from './user';
import { UserType } from './user_type';
import { UserSocialHandle } from './user_social_handle';
import { SocialSession } from './social_sessions';
import { RegisteredBlockchain } from './registered_blockchain';
import { RegisteredWallet } from './registered_wallets';

export function associateModels() {
	User.belongsTo(UserType, {
		foreignKey: 'user_type',
		targetKey: 'user_type_id',
		as: 'userType',
	});

	User.belongsTo(RegisteredWallet, {
		foreignKey: 'wallet',
		targetKey: 'wallet_id',
		as: 'walletDetails',
	});

	UserSocialHandle.belongsTo(User, {
		foreignKey: 'user_id',
		targetKey: 'users_id',
		as: 'user',
	});

	User.hasMany(UserSocialHandle, {
		foreignKey: 'user_id',
		sourceKey: 'users_id',
		as: 'socialHandles',
	});

	SocialSession.belongsTo(UserSocialHandle, {
		foreignKey: 'social_handle_id',
		targetKey: 'user_social_handle_id',
		as: 'socialHandle',
	});

	UserSocialHandle.hasMany(SocialSession, {
		foreignKey: 'social_handle_id',
		sourceKey: 'user_social_handle_id',
		as: 'socialSessions',
	});

	RegisteredWallet.belongsTo(RegisteredBlockchain, {
		foreignKey: 'chain',
		targetKey: 'chain_id',
		as: 'blockchain',
	});

	RegisteredBlockchain.hasMany(RegisteredWallet, {
		foreignKey: 'chain',
		sourceKey: 'chain_id',
		as: 'wallets',
	});
}
