/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import path from 'path';
import { messages, serverConfig } from '../constants';
import dotenv from 'dotenv';
import { logger } from '../lib';

// function to get env with validation
export function getEnv(envKey: string): string {
	const data: string | undefined = process.env[envKey];

	if (!data) {
		logger.error(messages.info.config.env + ': ' + envKey);
		process.exit(1);
	}

	return data;
}

const { development, production } = serverConfig.essentials.env_files;

let envPath: string = path.resolve('../../../.env');
dotenv.config({ path: envPath });
envPath += getEnv('NODE_ENV') == 'development' ? development : production;

dotenv.config({ path: envPath });

export const envValues = {
	DATABASE_URL: getEnv('DB_URL'),
	ENVIRONMENT: getEnv('NODE_ENV'),
	PORT: getEnv('PORT'),
	GOOGLE_CLIENT_SECRET: getEnv('GOOGLE_CLIENT_SECRET'),
	GOOGLE_CLIENT_ID: getEnv('GOOGLE_CLIENT_ID'),
	GOOGLE_REDIRECT_URI: getEnv('GOOGLE_REDIRECT_URI'),
	JWT_SECRET: getEnv('JWT_SECRET'),
	KAFAKA_SERVICE: getEnv('KAFAKA_SERVICE'),
	// JWT_EXPIRE: getEnv('JWT_EXPIRE'),
	// CORS_ORIGIN: getEnv('CORS_ORIGIN'), // handler , seperation
	// REDIS_URL: getEnv('REDIS_URL'),
	// SERVICES PORT
	AUTH_SERVICE_PORT: getEnv('AUTH_SERVICE_PORT'),
	ADMIN_SERVICE_PORT: getEnv('ADMIN_SERVICE_PORT'),
	APP_STORE_SERVICE_PORT: getEnv('APP_STORE_SERVICE_PORT'),
	APP_MANAGEMENT_SERVICE_PORT: getEnv('APP_MANAGEMENT_SERVICE_PORT'),
	WALLET_SERVICE_PORT: getEnv('WALLET_SERVICE_PORT'),
	SUPPORT_SERVICE_PORT: getEnv('SUPPORT_SERVICE_PORT'),
	USER_APP_MANAGER_PORT: getEnv('USER_APP_MANAGER_PORT'),
	REFERRAL_SERVICE_PORT: getEnv('REFERRAL_SERVICE_PORT'),
	REDIS_PORT: getEnv('REDIS_PORT'),
	REDIS_HOST: getEnv('REDIS_HOST'),
	HMAC_SERVICE_SECRET: getEnv('HMAC_SERVICE_SECRET'),
	// QUEUE_SERVER_01: getEnv('QUEUE_SERVER_01'),
} as const;
