/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { Sequelize } from 'sequelize';
import { envValues, logger, messages, serverConfig } from '@deps/foundation';

// Validate required env variables
// const {
//   DB_NAME,
//   DB_USER,
//   DB_PASSWORD,
//   DB_HOST,
//   DB_DIALECT,
// } = process.env;

// if (!DB_NAME || !DB_USER || !DB_PASSWORD || !DB_HOST || !DB_DIALECT) {
//   throw new Error('Missing required database environment variables.');
// }

// const sequelize = new Sequelize(
//   DB_NAME,
//   DB_USER,
//   DB_PASSWORD,
//   {
//     host: DB_HOST,
//     dialect: DB_DIALECT as Dialect,
//     logging: false,
//   }
// );

export class DatabaseHandler {
	private static _databaseInstance: Sequelize;

	constructor() {}

	// to get database instance
	static getInstance(): Sequelize {
		if (!DatabaseHandler._databaseInstance) {
			DatabaseHandler._databaseInstance = new Sequelize(envValues.DATABASE_URL, {
				logging: serverConfig.essentials.allow_db_config ? console.log : false,
				pool: serverConfig.essentials.db_pool_config,
			});
		}

		return DatabaseHandler._databaseInstance;
	}

	// to authenticate database
	static async connect(): Promise<void> {
		try {
			await DatabaseHandler._databaseInstance.authenticate();
			logger.info(messages.info.database.db_auth_sucess);
		} catch (err: unknown) {
			if (err instanceof Error) {
				logger.error(err.message);
			}
			logger.error(err);
			throw err;
		}
	}

	// to close connection
	static async closeConnection(): Promise<void> {
		const { db_connection_close_failed, db_connection_close } = messages.info.database;
		try {
			await this._databaseInstance.close();
			logger.info(db_connection_close);
		} catch (error: unknown) {
			if (error instanceof Error) {
				logger.error(error.message);
			}
			logger.error(db_connection_close_failed + '\n' + error);
		}
	}
}

export default DatabaseHandler;
