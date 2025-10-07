import { consumeKafkaMessage } from '@deps/foundation';
import { KafkaTopics } from '@deps/foundation';
import { UserAccountCreated } from '@deps/foundation';

export const initAdminKafkaListeners = async () => {
  await consumeKafkaMessage<UserAccountCreated>(
    KafkaTopics.UserAccountCreated,
    async (data) => {
      console.log('[AdminService] User account created:', data);
    }
  );
};
