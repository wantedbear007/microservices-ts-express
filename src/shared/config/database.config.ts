/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


// // sequilize config
// import 'reflect-metadata';
// import { Sequelize } from 'sequelize';
// import { envValues } from './env.config';
// import { messages, serverConfig } from '../constants';
// import { container, inject, singleton } from 'tsyringe';
// import { logger } from '../lib';

// container.register<string>('DATABASE_URL', { useValue: envValues.DATABASE_URL });

// // database handler
// @singleton()
// export class DatabaseHandler {
// 	private _databaseInstance: Sequelize;

// 	constructor(@inject('DATABASE_URL') private _databaseUrl: string) {
// 		this._databaseInstance = new Sequelize(this._databaseUrl, {
// 			logging: console.log,
// 			pool: serverConfig.essentials.db_pool_config,
// 		});
// 	}

// 	// authenticate database
// 	async authenticateDatabase(): Promise<void> {
// 		try {
// 			await this._databaseInstance.authenticate();
// 			logger.info(messages.info.database.db_auth_sucess);
// 		} catch (error: unknown) {
// 			// specify the error problem, means use unknown
// 			if (error instanceof Error) {
// 				logger.error(error.message);
// 			}
// 			logger.error(error);
// 			process.exit(0);
// 		}
// 	}

// 	// close database connection
// 	async closeConnection(): Promise<boolean> {
// 		const { db_connection_close_failed, db_connection_close } = messages.info.database;

// 		try {
// 			await this._databaseInstance.close();
// 			logger.info(db_connection_close);
// 			return true;
// 		} catch (error: unknown) {
// 			// specify the error problem
// 			if (error instanceof Error) {
// 				logger.error(error.message);
// 			}
// 			logger.error(db_connection_close_failed + '\n' + error);
// 		}
// 		return false;
// 	}
// }

// // get instance of database (DI)
// export async function getDbInstance(): Promise<DatabaseHandler> {
// 	return container.resolve(DatabaseHandler);
// }
