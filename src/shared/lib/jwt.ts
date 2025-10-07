/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import jwt from 'jsonwebtoken';
import { envValues } from '../config';

export class JWT {
	constructor() {}

	/**
	 * Sign data in JWT token.
	 *
	 * @param rawData - Data that need to be enclosed in JWT token
	 * @param expiresIn - expiry time of JWT token
	 * @returns Signed JWT
	 */
	static generateToken(rawData: Object, expiresIn: '1h'): string {
		return jwt.sign(rawData, envValues.JWT_SECRET, { expiresIn: expiresIn, algorithm: 'RS256' });
	}

	/**
	 * Validate signed JWT token.
	 *
	 * @param rawData - data that is signed
	 * @returns boolean that signature is of provided data
	 */
	static verifyToken(rawData: string): any | null {
		try {
			return jwt.verify(rawData, envValues.JWT_SECRET);
		} catch (err) {
			return null;
		}
	}
}

