import { httpResponses, JWT, logger, messages, ServerResponse } from '@deps/foundation';
import { ServiceGetUserDetails } from '../types';
import { DatabaseError, Sequelize, TimeoutError } from 'sequelize';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';


export async function getUserDetails(args: ServiceGetUserDetails): Promise<ServerResponse> {
	const serverResponse: ServerResponse = {
		success: false,
		timestamp: Date.now(),
		statusCode: 500,
	};

	try {

    logger.info("testing out features")

		// validation
		if (args.token.length <= 0) {
			serverResponse.statusCode = parseInt(httpResponses.bad_request.code);
			serverResponse.message = httpResponses.bad_request.message;
		}
		// jwt verification
		const jwtVerificationResult = JWT.verifyToken(args.token);

		if (!jwtVerificationResult) {
			throw new JsonWebTokenError(messages.info.JWT.invalid_jwt);
		}

    logger.info("testing out features")

		// repository access

    const tempData = {
      "name": "testing",
      "abc": "no"
    }

    serverResponse.data = tempData;
    serverResponse.statusCode = parseInt(httpResponses.ok.code)
    

	} catch (err: unknown) {
		logger.error(messages.info.service.auth_service + err);
		if (err instanceof Error) {
			serverResponse.message = httpResponses.internal_server_error.message;
		} else if (err instanceof DatabaseError) {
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
