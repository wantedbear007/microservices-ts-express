/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { logger, messages, serverConfig } from '@deps/foundation';
import {
	appInstance,
	DatabaseHandler,
	KafkaMessageHandler,
	RedisHandler,
	startServer,
} from './config';

// import { connectRedis } from '../../shared/config/redis.config';
// import redisClient from '../../shared/config/redis.config';

import { v1Routes } from './api';

serverConfig.services_running.app_store_service &&
	(async function main() {
		try {
			DatabaseHandler.getInstance();
			await DatabaseHandler.connect();
			appInstance.use(v1Routes);
			startServer();

			// const msgQueue = new KafkaMessageHandler();
			// await msgQueue.initKafka();

			// await KafkaMessageHandler.sendMessage(
			// 	'test',
			// 	'Hello from finaaaaaaaaaaa',
			// );

			// await KafkaMessageHandler.receiveMessage('test', async (msg: string) => {
			// 	try {
			// 		// logger.info("message is ", msg)
			// 		// const parsed = JSON.parse(msg);

			// 		console.log('Received message:', msg);
			// 		// Do something with parsed message
			// 	} catch (err) {
			// 		console.error('Failed to parse message', err);
			// 	}
			// });

			// await connectRedis();

			// if (!redisClient.isOpen) {
			// throw new Error(messages.info.redis.connection_failed);
			// }

			// await redisClient.set('testKey', 'Hello');
			// const value = await redisClient.get('testKey');
			// console.log('Redis Value:', value);

			// import { RedisHandler } from './RedisHandler';

			// async function testRedisHandler() {
			// 	await RedisHandler.setHashField('session:123', 'userId', 'charu001');
			// 	const userId = await RedisHandler.getHashField('session:123', 'userId');
			// 	console.log('User ID:', userId);
			// }

			// testRedisHandler();
		} catch (err: unknown) {
			if (err instanceof Error) {
				logger.error(err.message);
			}

			logger.error(messages.info.service.app_store_service + err);
			process.exit(0);
		}
	})();
