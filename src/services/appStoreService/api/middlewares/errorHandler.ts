/* 
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { httpResponses } from '@deps/foundation';

export class AppError extends Error {
	statusCode: number;
	status: string;
	isOperational: boolean;

	constructor(message: string, statusCode: number) {
		super(message);
		this.statusCode = statusCode;
		this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
		this.isOperational = true;

		Error.captureStackTrace(this, this.constructor);
	}
}

export const catchAsync = (fn: Function) => {
	return (req: any, res: any, next: any) => {
		fn(req, res, next).catch(next);
	};
};

export const createAppError = (type: keyof typeof httpResponses): AppError => {
	const { message, code } = httpResponses[type];
	return new AppError(message, parseInt(code));
};

// Optional
// export const notFound = createAppError('not_found');
// export const unauthorized = createAppError('unauthorized');
// export const badRequest = createAppError('bad_request');
// export const internalServerError = createAppError('internal_server_error');
