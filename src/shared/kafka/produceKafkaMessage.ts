import { KafkaMessageHandler } from './kafkaHandler';
import { KafkaTopicKey, KafkaTopics } from './topics';
import { HMACSignature, ServerResponse, HMACDataParam } from '@deps/foundation';
import { logger } from '@deps/foundation';

export const produceKafkaMessage = async <T extends HMACDataParam>(
  topicKey: KafkaTopicKey,
  data: T
): Promise<void> => {
  try {
    const kafkaHandler = KafkaMessageHandler.getInstance();
    await kafkaHandler.initKafka();

    const signature = HMACSignature.generateHMACSignature(data);

    const payload: ServerResponse<T> = {
      success: true,
      data,
      signature,
      timestamp: Date.now(),
      message: 'None',
    };

    await KafkaMessageHandler.sendMessage(KafkaTopics[topicKey], JSON.stringify(payload));
    logger.info(`[Kafka] Message sent to topic: ${KafkaTopics[topicKey]}`);
  } catch (err) {
    logger.error(`[Kafka Producer Error] ${(err as Error).message}`);
  }
};
