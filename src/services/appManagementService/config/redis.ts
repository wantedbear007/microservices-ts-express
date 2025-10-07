/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { logger, redisClient } from '@deps/foundation';

class RedisHandler {
	constructor() {}

	static async setHashField(hashKey: string, field: string, value: string): Promise<boolean> {
		try {
			if (!redisClient.isOpen) {
				await redisClient.connect();
			}
			await redisClient.hSet(hashKey, field, value);
			logger.info(` HSET → ${hashKey}.${field} = ${value}`);
			return true;
		} catch (err: unknown) {
			if (err instanceof Error) {
				logger.error(`HSET failed for ${hashKey}.${field}:`, err);
			}
			logger.error(`HSET failed for ${hashKey}.${field}:`, err);
			return false;
		}
	}

	static async getHashField(hashKey: string, field: string): Promise<string | null> {
		try {
			if (!redisClient.isOpen) {
				await redisClient.connect();
			}
			const value = await redisClient.hGet(hashKey, field);
			logger.info(`HGET → ${hashKey}.${field} = ${value}`);
			return value;
		} catch (err: unknown) {
			if (err instanceof Error) {
				logger.error(`HGET failed for ${hashKey}.${field}:`, err);
			}
			logger.error(`HGET failed for ${hashKey}.${field}:`, err);
			throw err;
		}
	}
}

export { RedisHandler };
