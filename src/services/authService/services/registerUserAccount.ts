import {
	httpResponses,
	JWT,
	logger,
	messages,
	ServerResponse,
	HMACSignature,
} from '@deps/foundation';
import { DatabaseError, TimeoutError } from 'sequelize';
import * as userRepository from '../repositories/userRepository';
import { publishUserAccountCreated } from '../kafka/publishUserAccountCreated';
import { IUserRegistrationInput } from '../types';

export async function registerUserAccountService(args: IUserRegistrationInput): Promise<ServerResponse> {
	const serverResponse: ServerResponse = {
		success: false,
		timestamp: Date.now(),
		statusCode: 500,
	};

	try {
		logger.info('Starting user registration via social login');

		const { did, web3_name, wallet, user_type, profile_picture ,email } = args;

		if (!did || !web3_name || !wallet || !user_type) {
			serverResponse.statusCode = parseInt(httpResponses.bad_request.code);
			serverResponse.message = 'Required fields missing: did, web3_name, wallet, user_type';
			return serverResponse;
		}

		const existingUser = await userRepository.findByDidOrWeb3Name(did, web3_name);
		if (existingUser) {
			serverResponse.statusCode = parseInt(httpResponses.conflict.code);
			serverResponse.message = 'DID or Web3 name already in use';
			return serverResponse;
		}

		const newUser = await userRepository.createUser({
			did,
			web3_name,
			wallet,
			user_type,
			profile_picture,
			email,
			is_active: true,
		});

		const token = JWT.generateToken({ userId: newUser.users_id }, '1h',);

		const kafkaPayload = {
			userId: newUser.users_id,
			email: newUser.email || '',
			fullName: newUser.web3_name || '',
			timestamp: Date.now(),
		};
		const signature = HMACSignature.generateHMACSignature(kafkaPayload);
		await publishUserAccountCreated({ ...kafkaPayload, signature });

		serverResponse.statusCode = parseInt(httpResponses.created.code);
		serverResponse.success = true;
		serverResponse.message = 'User registered successfully';
		serverResponse.data = { token };
		serverResponse.signature = signature;

		logger.info('User registration successful');
	} catch (err) {
		logger.error(messages.info.service.auth_service + err);
		if (err instanceof DatabaseError) {
			serverResponse.message = httpResponses.service_unavailable.message;
			serverResponse.statusCode = parseInt(httpResponses.service_unavailable.code);
		} else if (err instanceof TimeoutError) {
			serverResponse.message = httpResponses.gateway_timeout.message;
			serverResponse.statusCode = parseInt(httpResponses.gateway_timeout.code);
		} else {
			serverResponse.message = httpResponses.internal_server_error.message;
		}
	} finally {
		return serverResponse;
	}
}
