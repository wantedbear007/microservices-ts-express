/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import express, { NextFunction, Request, Response } from 'express';
import bodyParser from 'body-parser';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { rateLimit } from 'express-rate-limit';
import { envValues, httpResponses, logger, messages } from '@deps/foundation';

const appInstance = express();

// configs
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	// store: ... , // Redis, Memcached, etc. See below.
});

// middlewares
appInstance.use(bodyParser.json({ limit: '10kb' }));
appInstance.use(bodyParser.urlencoded({ limit: '10kb', extended: true }));
appInstance.use(helmet()); // for security
appInstance.use(cors({ origin: '*', credentials: true }));
appInstance.use(compression()); // compresses the payload
appInstance.use(limiter);
appInstance.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
	logger.error(err);
	res
		.status(parseInt(httpResponses.internal_server_error.code))
		.json({ message: httpResponses.internal_server_error.message });
});

function startServer(): void {
	appInstance.listen(envValues.AUTH_SERVICE_PORT, () => {
		logger.info(
			messages.info.service.app_management_service + envValues.APP_MANAGEMENT_SERVICE_PORT,
		);
	});
}

export { appInstance, startServer };
