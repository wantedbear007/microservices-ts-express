/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../middlewares/errorHandler';
import { GoogleAuthRequest } from '../../../types/auth/google.types';
import { userSocialHandleSchema } from '../../../models/users/user_social_handle';
import { ZodError } from 'zod';
import * as userRepo from '../../../repositories/authRepository';
import { httpResponses } from '@deps/foundation';
import GoogleAuthService from '../../../services/auth/google.service';

const googleLogin = (req: Request, res: Response) => {
	const authUrl = new GoogleAuthService().getAuthUrl();
	// const authUrl = googleAuthService.getAuthUrl();
	res.redirect(authUrl);
};

const googleCallback = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
	const code = req.query.code as string;
	if (!code) {
		const { code: statusCode } = httpResponses.bad_request;
		return res.status(parseInt(statusCode)).json({
			success: false,
			message: 'Authorization code is required for Google login',
		});
	}
	const tokens = await new GoogleAuthService().getTokens(code);

	// const tokens = await googleAuthService.getTokens(code);

	const responseData = {
		success: true,
		tokens,
	};

	const { code: statusCode } = httpResponses.ok;
	res.status(parseInt(statusCode)).json(responseData);
});

const googleVerify = catchAsync(
	async (req: GoogleAuthRequest, res: Response, next: NextFunction) => {
		const authorizationHeader = req.headers.authorization;
		const idToken =
			authorizationHeader && authorizationHeader.startsWith('Bearer')
				? authorizationHeader.split(' ')[1]
				: authorizationHeader;

		if (!idToken) {
			const { code: statusCode } = httpResponses.bad_request;
			return res.status(parseInt(statusCode)).json({
				success: false,
				message: 'ID token is required',
			});
		}

		// const { user, accessToken, refreshToken } = await googleAuthService.verifyIdToken(idToken);
		const { user, accessToken, refreshToken } = await new GoogleAuthService().verifyIdToken(
			idToken,
		);

		const userData = {
			provider: 'google',
			social_id: user.google_id,
			email: user.email,
			display_name: user.name,
			profile_picture: user.picture,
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

		let userRecord = await userRepo.findByProviderAndSocialId('google', user.google_id);

		if (!userRecord) {
			userRecord = await userRepo.createUserSocialHandle(userData);
		} else {
			await userRepo.updateLastLogin(userRecord.user_social_handle_id);
		}

		const responseData = {
			success: true,
			user: {
				google_id: user.google_id,
				email: user.email,
				name: user.name,
				picture: user.picture,
			},
			access_token: accessToken,
			refresh_token: refreshToken,
		};

		const { code } = httpResponses.ok;
		res.status(parseInt(code)).json(responseData);
	},
);

export { googleVerify, googleLogin, googleCallback };
