import { ServerResponse } from '@deps/foundation';
import { Request, Response } from 'express';
import { getUserDetails } from '../../services';

export async function getUserDetailsController(req: Request, res: Response) {
	const responseFromService: ServerResponse = await getUserDetails({
		token: req.headers.authorization || "",
	});

	res.status(responseFromService.statusCode).json(responseFromService);
}
