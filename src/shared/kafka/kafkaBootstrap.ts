import { KafkaMessageHandler } from './kafkaHandler'; 
import { KafkaTopics } from './topics'; 
import { logger } from '@deps/foundation';

export async function bootstrapKafkaTopics(): Promise<void> {
	try {
		const kafkaHandler = KafkaMessageHandler.getInstance();
		await kafkaHandler.initKafka();

		const admin = KafkaMessageHandler['kafka'].admin();
		await admin.connect();

		const existingTopics = await admin.listTopics();
        // console.log(existingTopics)
		
		const allTopics = Object.values(KafkaTopics);
 
		const topicsToCreate = allTopics.filter((topic) => !existingTopics.includes(topic));

		if (topicsToCreate.length > 0) {
			await admin.createTopics({
				topics: topicsToCreate.map((topic) => ({
					topic,
					numPartitions: 1,
			 		replicationFactor: 1, 
				})),
			});

			logger.info(`[Kafka Bootstrap] Created topics: ${topicsToCreate.join(', ')}`);
		} else {
			logger.info('[Kafka Bootstrap] All Kafka topics already exist.');
		}

		await admin.disconnect();
		logger.info('[Kafka Bootstrap] Admin client disconnected');
	} catch (err) {
		const errorMsg = err instanceof Error ? err.message : JSON.stringify(err);
		logger.error(`[Kafka Bootstrap Error] ${errorMsg}`);
	}
}
