/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


/**
 * Generic interface representing a standardized API response.
 *
 * @template T - The shape of the response data payload.
 *
 * @property {boolean} success - Indicates whether the operation was successful.
 * @property {string} [signature] - Optional cryptographic signature to verify response authenticity.
 * @property {string} [message] - Optional message providing additional context, such as error or status information.
 * @property {T} [data] - Optional payload containing the actual response data.
 * @property {number} timestamp - ISO 8601 formatted timestamp indicating when the response was generated.
 */

export interface ServerResponse<T = any> {
	success: boolean;
	statusCode: number; 
	signature?: string;
	message?: string;
	data?: T;
	timestamp: number;
}
