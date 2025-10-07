/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { createClient } from 'redis';
import { envValues } from './env.config';
import { messages } from '../constants';
import { logger } from '../lib';

const redisClient = createClient({
	socket: {
		host: envValues.REDIS_HOST,
		port: parseInt(envValues.REDIS_PORT),
	},
});

redisClient.on('error', (err: unknown) => {
	if (err instanceof Error) {
		logger.error('Redis CLient Error: ', err.message);
	}
	logger.error(' Redis Client Error:', err);
});

export const connectRedis = async () => {
	if (!redisClient.isOpen) {
		try {
			await redisClient.connect();
			logger.info(messages.info.redis.connection);
		} catch (error) {
			logger.error(messages.info.redis.connection_failed, error);
		}
	}
};

export { redisClient };
