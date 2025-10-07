/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { HMACDataParam, HMACSignature, logger, messages, serverConfig, ServerResponse } from '@deps/foundation';
import {
	appInstance,
	DatabaseHandler,
	KafkaMessageHandler,
	startServer,
	RedisHandler,
} from './config';
import { v1Routes } from './api';
import { initAdminKafkaListeners } from './kafka';
import { bootstrapKafkaTopics } from '@deps/foundation';
// import { initAdminKafkaConsumer } from './kafka/kafka.consumer';
// import { connectRedis } from '../../shared/config/redis.config';
// import redisClient from '../../shared/config/redis.config';

serverConfig.services_running.admin_service &&
	(async function main() {
		try {
			DatabaseHandler.getInstance();
			await DatabaseHandler.connect();
			appInstance.use(v1Routes);
			await bootstrapKafkaTopics(); 
			await initAdminKafkaListeners();
			logger.info('[AdminService] Kafka listeners initialized.');
			
			startServer();
			logger.info('[AdminService] Server started successfully.');

			// const data: HMACDataParam = {
			// 	name: 'bhanu',
			// 	testing: true,
			// };

			// const signature = HMACSignature.generateHMACSignature(data);

			// const dataResponse: ServerResponse<Record<string, any>> = {
			// 	success: true,
			// 	timestamp: Date.now(),
			// 	data: data,
			// 	message: 'None', // should not be sent if res is successfull
			// 	signature: signature,
			// };

			// console.log('Final data response looks like ', dataResponse);

			// const data1: Record<string, any> = {
			// 	name: 'bhanu1',
			// 	testing: true,
			// };

			// const signature2 = HMACSignature.generateHMACSignature(data1);

			// const validation = HMACSignature.validateHMACSignature(data1, signature);

			// console.log('signature is ', validation);
			// console.log('signature is ', signature2);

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

			logger.error(messages.info.service.admin_service + err);
			process.exit(0);
		}
	})();
