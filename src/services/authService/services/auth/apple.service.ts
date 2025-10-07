/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import { promisify } from 'util';
import { AppleTokenPayload, AppleUserDTO } from '../../types/auth/apple.types';
import { AppError, createAppError } from '../../api/middlewares/errorHandler';
import { httpResponses } from '@deps/foundation';

// Initialize JWKS client for Apple
const client = jwksClient({
	jwksUri: 'https://appleid.apple.com/auth/keys',
	timeout: 30000,
});

// Promisify getSigningKey
const getSigningKey = promisify((kid: string, callback: any) => {
	client.getSigningKey(kid, (err, key) => {
		if (err) return callback(err);
		const signingKey = key?.getPublicKey();
		if (!signingKey) return callback(new Error('Signing key is undefined'));
		callback(null, signingKey);
	});
});

class AppleAuthService {
	async verifyIdentityToken(
		identityToken: string,
		name?: string,
		picture?: string,
	): Promise<{ user: AppleUserDTO; accessToken: string; refreshToken: string }> {
		try {
			const tokenHeader = this.decodeTokenHeader(identityToken);
			if (!tokenHeader || !tokenHeader.kid) {
				throw createAppError('bad_request');
			}

			const signingKey = (await getSigningKey(tokenHeader.kid)) as string;

			const decodedToken = (await this.verifyToken(identityToken, signingKey)) as AppleTokenPayload;

			const { sub, email, email_verified } = decodedToken;

			if (!sub || !email) {
				throw createAppError('bad_request');
			}

			const user: AppleUserDTO = {
				appleId: sub,
				email,
				name: name || 'Apple User',
				picture,
				emailVerified: !!email_verified,
			};

			const accessToken = this.generateAccessToken(sub, email);
			const refreshToken = this.generateRefreshToken(sub, email);

			return { user, accessToken, refreshToken };
		} catch (error) {
			console.error('Error verifying Apple token:', error);
			if (error instanceof AppError) {
				throw error;
			}
			throw createAppError('bad_request');
		}
	}

	private decodeTokenHeader(token: string): { kid: string } | null {
		try {
			const [headerEncoded] = token.split('.');
			const headerJSON = Buffer.from(headerEncoded, 'base64').toString('utf8');
			return JSON.parse(headerJSON);
		} catch (error) {
			console.error('Error decoding token header:', error);
			return null;
		}
	}

	private verifyToken(token: string, signingKey: string): Promise<object> {
		return new Promise((resolve, reject) => {
			jwt.verify(token, signingKey, { algorithms: ['RS256'] }, (err, decoded) => {
				if (err) return reject(err);
				if (typeof decoded === 'object' && decoded !== null) {
					resolve(decoded);
				} else {
					reject(new Error('Decoded token is not an object'));
				}
			});
		});
	}

	generateAccessToken(user_id: string, email: string): string {
		return jwt.sign({ id: user_id, email }, process.env.JWT_SECRET || 'your_jwt_secret', {
			expiresIn: '15m',
		});
	}

	generateRefreshToken(user_id: string, email: string): string {
		return jwt.sign({ id: user_id, email }, process.env.JWT_SECRET || 'your_jwt_secret', {
			expiresIn: '7d',
		});
	}
}

// export default new AppleAuthService();
export default AppleAuthService;
