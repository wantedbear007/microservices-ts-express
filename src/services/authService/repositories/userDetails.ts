import { User } from '../models';
import { IGetUserDetails } from '../types';

export async function getUserDetails(args: IGetUserDetails) {
	try {
		return await User.findByPk(args.userId);
	} catch (err: unknown) {
		throw err;
	}
}
