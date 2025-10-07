/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { createLogger, format, transports } from 'winston';
import { serverConfig } from '../constants';

const { combine, timestamp, printf, colorize, align } = format;

export const logger = createLogger({
	level: process.env.LOG_LEVEL || 'info',
	format: combine(
		colorize({ all: true }),
		timestamp({
			format: serverConfig.essentials.loggerTimeFormat,
		}),
		align(),
		printf((info) => `[${info.timestamp}] ${info.level}: ${info.message}`),
	),

	transports: [new transports.Console()],
});
