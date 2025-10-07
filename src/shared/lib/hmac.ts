/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import * as crypto from 'crypto';
import { envValues } from '../config';

export type HMACDataParam = Record<string, string | number | boolean | Object>;

export class HMACSignature {
	constructor() {}

	/**
	 * To generate a hash to validate b/w services.
	 *
	 * @param data - data that is need to be signed
	 * @returns signature for provided data
	 */
	static generateHMACSignature(data: HMACDataParam): string {
		const HMACSecret = envValues.HMAC_SERVICE_SECRET;

		return crypto.createHmac('sha256', HMACSecret).update(JSON.stringify(data)).digest('hex');
	}

	/**
	 * to validate signature.
	 *
	 * @param data - data that is signed
	 * @param signature - signature of data
	 * @returns boolean that signature is of provided data
	 */
	static validateHMACSignature(data: HMACDataParam, signature: string): boolean {
		const expectedSignature = HMACSignature.generateHMACSignature(data);
		return crypto.timingSafeEqual(
			Buffer.from(expectedSignature, 'hex'),
			Buffer.from(signature, 'hex'),
		);
	}
}
