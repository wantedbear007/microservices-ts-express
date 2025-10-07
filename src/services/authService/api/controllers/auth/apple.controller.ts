/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Response, NextFunction } from 'express';
import appleAuthService from '../../../services/auth/apple.service';
import { catchAsync } from '../../middlewares/errorHandler';
import { AppleAuthRequest } from '../../../types/auth/apple.types';
import { userSocialHandleSchema } from '../../../models/users/user_social_handle';
import { ZodError } from 'zod';
import * as userRepo from '../../../repositories/authRepository';
import { httpResponses } from '@deps/foundation';
import AppleAuthService from '../../../services/auth/apple.service';

// Verify Apple identity token and return user data
export const appleVerify = catchAsync(
	async (req: AppleAuthRequest, res: Response, next: NextFunction) => {
		const { identityToken, name, picture } = req.body;

		if (!identityToken) {
			const { code: statusCode } = httpResponses.bad_request;
			return res.status(parseInt(statusCode)).json({
				success: false,
				message: 'Identity token is required',
			});
		}

		const { user, accessToken, refreshToken } = await new AppleAuthService().verifyIdentityToken(
			identityToken,
			name,
			picture,
		);
		const userData = {
			provider: 'apple',
			social_id: user.appleId,
			email: user.email,
			displayName: user.name,
			profilePicture: user.picture,
		};

		try {
			userSocialHandleSchema.parse(userData);
		} catch (err) {
			if (err instanceof ZodError) {
				const { code: statusCode } = httpResponses.bad_request;
				return res.status(parseInt(statusCode)).json({
					success: false,
					message: 'Invalid user data',
					errors: err.errors,
				});
			}
			throw err;
		}

		let userRecord = await userRepo.findByProviderAndSocialId('apple', user.appleId);

		if (!userRecord) {
			userRecord = await userRepo.createUserSocialHandle(userData);
		} else {
			await userRepo.updateLastLogin(userRecord.user_social_handle_id);
		}
		const responseData = {
			success: true,
			user: {
				appleId: user.appleId,
				email: user.email,
				name: user.name,
				picture: user.picture,
			},
			access_token: accessToken,
			refresh_token: refreshToken,
		};

		const { code: statusCode } = httpResponses.ok;
		res.status(parseInt(statusCode)).json(responseData);
	},
);
