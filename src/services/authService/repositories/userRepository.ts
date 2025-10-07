import { User } from '../models/users';
import { IUserRegistrationInput } from '../types';
import { Op } from 'sequelize';

export async function findByDidOrWeb3Name(did: string, web3_name: string) {
	try {
		return await User.findOne({
			where: {
				[Op.or]: [{ did }, { web3_name }],
			},
		});
	} catch (err) {
		throw new Error(`Error finding user by DID or Web3 name: ${err}`);
	}
}

export async function findByEmail(email: string) {
	try {
		return await User.findOne({
			where: { email },
		});
	} catch (err) {
		throw new Error(`Error finding user by email: ${err}`);
	}
}

export async function createUser(data: IUserRegistrationInput) {
	try {
		return await User.create(data);
	} catch (err) {
		throw new Error(`Error creating user: ${err}`);
	}
}

export async function updateLastLogin(users_id: string) {
	try {
		await User.update(
			{ last_login: new Date() },
			{ where: { users_id } }
		);
	} catch (err) {
		throw new Error(`Error updating last login: ${err}`);
	}
}
