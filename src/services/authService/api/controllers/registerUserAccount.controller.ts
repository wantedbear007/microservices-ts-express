import { ServerResponse } from '@deps/foundation';
import { Request, Response } from 'express';
import { registerUserAccountService } from '../../services/registerUserAccount';

export async function registerUserAccountController(req: Request, res: Response) {
	const responseFromService: ServerResponse = await registerUserAccountService({
		did: req.body.did,
		web3_name: req.body.web3_name,
		wallet: req.body.wallet,
		user_type: req.body.user_type,
		email: req.body.email,
		profile_picture: req.body.profile_picture,
		is_active : true,
	});

	res.status(responseFromService.statusCode).json(responseFromService);
}