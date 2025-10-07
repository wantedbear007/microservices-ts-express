// // admin-service/kafka/produceKafkaMessage.ts

// import { KafkaMessageHandler } from '../config'; // or shared path if moved
// import {
//   HMACSignature,
//   logger,
//   ServerResponse,
// } from '@deps/foundation'; // Use only what's necessary

// /**
//  * Sends a structured and signed message to a Kafka topic.
//  *
//  * @param topic - The Kafka topic to send the message to
//  * @param data - The payload to send (will be signed and wrapped)
//  */
// export const produceKafkaMessage = async (
//   topic: string,
//   data: Record<string, any>
// ): Promise<void> => {
//   try {
//     // Initialize Kafka connection if not already done
//     const kafkaHandler = new KafkaMessageHandler();
//     await kafkaHandler.initKafka();

//     // Generate secure signature
//     const signature = HMACSignature.generateHMACSignature(data);

//     // Prepare the full message payload with metadata
//     const messagePayload: ServerResponse<Record<string, any>> = {
//       success: true,
//       timestamp: Date.now(),
//       data,
//       message: 'None',
//       signature,
//     };

//     // Send message
//     await KafkaMessageHandler.sendMessage(topic, JSON.stringify(messagePayload));

//     logger.info(`[Kafka] Message sent to topic "${topic}"`);
//   } catch (err) {
//     const errorMsg = err instanceof Error ? err.message : JSON.stringify(err);
//     logger.error(`[Kafka Producer Error] ${errorMsg}`);
//   }
// };
