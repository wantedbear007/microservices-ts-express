/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { envValues, logger, messages, serverConfig } from '@deps/foundation';
import { Kafka, Producer, Consumer, EachMessagePayload } from 'kafkajs';

class KafkaMessageHandler {
	private static instance: KafkaMessageHandler;
	private static kafka: Kafka;
	private static producer: Producer;
	private static consumer: Consumer;

	private constructor() {}
   
	public static getInstance(): KafkaMessageHandler {
    if (!KafkaMessageHandler.instance) {
      KafkaMessageHandler.instance = new KafkaMessageHandler();
    }
    return KafkaMessageHandler.instance;
    }


	async initKafka(): Promise<void> {
		if (
			!KafkaMessageHandler.kafka ||
			!KafkaMessageHandler.producer ||
			!KafkaMessageHandler.consumer
		) {
			try {
				KafkaMessageHandler.kafka = new Kafka({
					clientId: serverConfig.queues.auth_service.queue_moksh,
					brokers: [envValues.KAFAKA_SERVICE],
				});

				KafkaMessageHandler.producer = KafkaMessageHandler.kafka.producer();
				KafkaMessageHandler.consumer = KafkaMessageHandler.kafka.consumer({
					groupId: serverConfig.queues.auth_service.groupId,
				});

				await KafkaMessageHandler.producer.connect();
				await KafkaMessageHandler.consumer.connect();

				logger.info(messages.info.service.kafka);
			} catch (err: unknown) {
				if (err instanceof Error) {
					logger.error(messages.info.service.auth_service + err.message);
				}
				logger.error(messages.info.service.auth_service + err);
			}
		} else {
			logger.warn(messages.info.service.kafka);
		}
	}

	static async sendMessage(topic: string, message: string): Promise<void> {
		if (KafkaMessageHandler.producer) {
			try {
				await KafkaMessageHandler.producer.send({
					topic,
					messages: [{ value: message }],
				});

				logger.info(`Message sent to topic "${topic}"`);
			} catch (err: unknown) {
				if (err instanceof Error) {
					logger.error(messages.info.service.auth_service + err.message);
				}
				logger.error(messages.info.service.auth_service + err);
			}
		} else {
			logger.warn(messages.info.service.kafka_not_connected);
		}
	}

	static async receiveMessage(
		topic: string,
		handler: (msg: string) => Promise<void>,
	): Promise<void> {
		if (KafkaMessageHandler.consumer) {
			try {
				await KafkaMessageHandler.consumer.subscribe({ topic, fromBeginning: true });

				await KafkaMessageHandler.consumer.run({
					eachMessage: async ({ message }: EachMessagePayload) => {
						if (message?.value) {
							const content = message.value.toString();
							try {
								await handler(content);
							} catch (err) {
								logger.error(
									messages.info.service.auth_service + 'Message processing failed: ' + err,
								);
							}
						}
					},
				});

				logger.info(`Subscribed to topic "${topic}"`);
			} catch (err: unknown) {
				if (err instanceof Error) {
					logger.error(messages.info.service.auth_service + err.message);
				}
				logger.error(messages.info.service.auth_service + err);
			}
		} else {
			logger.warn(messages.info.service.kafka_not_connected);
		}
	}
}

export { KafkaMessageHandler };
