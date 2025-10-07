/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { UserSocialHandle } from '../models';

export const findByProviderAndSocialId = async (provider: string, social_id: string) => {
	return await UserSocialHandle.findOne({
		where: { provider, social_id },
	});
};

export const createUserSocialHandle = async (data: {
	provider: string;
	social_id: string;
	email?: string;
	display_name?: string;
	profile_picture?: string;
	last_login?: Date;
}) => {
	return await UserSocialHandle.create(data);
};

export const updateLastLogin = async (userId: string) => {
	return await UserSocialHandle.update(
		{ last_login: new Date() },
		{ where: { user_social_handle_id: userId } },
	);
};
