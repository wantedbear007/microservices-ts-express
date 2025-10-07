/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { GoogleTokenPayload, GoogleUserDTO } from '../../types/auth/google.types';
import { AppError, createAppError } from '../../api/middlewares/errorHandler';
import { httpResponses } from '@deps/foundation';
import { envValues } from '@deps/foundation';

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI, JWT_SECRET } = envValues;
const oAuth2Client = new OAuth2Client(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI);

class GoogleAuthService {
	getAuthUrl(): string {
		return oAuth2Client.generateAuthUrl({
			access_type: 'offline',
			scope: ['profile', 'email'],
			prompt: 'consent',
		});
	}

	async getTokens(code: string): Promise<any> {
		try {
			const { tokens } = await oAuth2Client.getToken(code);
			return tokens;
		} catch (error) {
			console.error('Error getting tokens:', error);
			throw createAppError('bad_request');
		}
	}

	async verifyIdToken(
		idToken: string,
	): Promise<{ user: GoogleUserDTO; accessToken: string; refreshToken: string }> {
		try {
			const ticket = await oAuth2Client.verifyIdToken({
				idToken,
				audience: GOOGLE_CLIENT_ID,
			});

			const payload = ticket.getPayload() as GoogleTokenPayload | null;
			if (!payload) {
				throw createAppError('bad_request');
			}

			const { sub, email, email_verified, name, picture, given_name, family_name } = payload;

			if (!sub || !email || !name) {
				throw createAppError('bad_request');
			}

			const user: GoogleUserDTO = {
				google_id: sub,
				email,
				name,
				givenName: given_name,
				familyName: family_name,
				picture,
				emailVerified: !!email_verified,
			};

			const accessToken = this.generateAccessToken(sub, email);
			const refreshToken = this.generateRefreshToken(sub, email);
			return { user, accessToken, refreshToken };
		} catch (error) {
			console.error('Error verifying token:', error);
			if (error instanceof AppError) {
				throw error;
			}
			if (error instanceof Error && error.message?.includes('Token used too late')) {
				throw new AppError(
					'Token has expired. Please re-authenticate.',
					parseInt(httpResponses.bad_request.code),
				);
			}
			throw createAppError('bad_request');
		}
	}

	generateAccessToken(social_id: string, email: string): string {
		return jwt.sign({ id: social_id, email }, JWT_SECRET, {
			expiresIn: '15m',
		});
	}

	generateRefreshToken(social_id: string, email: string): string {
		return jwt.sign({ id: social_id, email }, JWT_SECRET, {
			expiresIn: '7d',
		});
	}
}

export default GoogleAuthService;
