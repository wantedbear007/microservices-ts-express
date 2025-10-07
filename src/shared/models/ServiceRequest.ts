/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


/**
 * Payload data defination for intercommuncation b/w services
 *
 * @template T - The shape of the payload data being sent in the request.
 *
 * @property {string} [signature] - digital signature used to verify the integrity and authenticity of the request.
 * @property {T} [data] - Optional payload containing the actual data being transmitted to the service.
 */
export interface ServiceRequest<T = any> {
	signature: string;
	data: T;
}
