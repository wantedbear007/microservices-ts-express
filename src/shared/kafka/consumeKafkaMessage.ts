import { KafkaMessageHandler } from './kafkaHandler';
import { HMACSignature, ServiceRequest } from '@deps/foundation';
import { logger } from '@deps/foundation';

export const consumeKafkaMessage = async <T>(
  topic: string,
  handler: (data: T) => Promise<void>
) => {
  try {
    const kafkaHandler = KafkaMessageHandler.getInstance();
    await kafkaHandler.initKafka();

    await KafkaMessageHandler.receiveMessage(topic, async (rawMessage) => {
      let parsed: ServiceRequest<T>;

      try {
        parsed = JSON.parse(rawMessage);
      } catch (err) {
        logger.error(`[Kafka] Invalid JSON received on topic: ${topic}`);
        return;
      }

      if (!parsed?.data || !parsed?.signature) {
        logger.error(`[Kafka] Invalid message format on topic: ${topic}`);
        return;
      }

      const isValid = HMACSignature.validateHMACSignature(parsed.data, parsed.signature);
      if (!isValid) {
        logger.error(`[Kafka] Signature invalid for topic: ${topic}`);
        return;
      }

      await handler(parsed.data);
    });

    logger.info(`[Kafka] Consumer started for topic: ${topic}`);
  } catch (err) {
    logger.error(`[Kafka Consumer Error] Topic: ${topic}, ${(err as Error).message}`);
  }
};
