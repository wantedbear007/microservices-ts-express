import { produceKafkaMessage } from '@deps/foundation';
import type { HMACDataParam } from '@deps/foundation';

export const publishUserAccountCreated = async (data: HMACDataParam) => {
	await produceKafkaMessage('UserAccountCreated', data);
};
