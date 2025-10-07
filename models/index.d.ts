import { Sequelize } from 'sequelize';

declare const db: {
	sequelize: Sequelize;
	Sequelize: typeof Sequelize;
	[key: string]: any; // for your models
};

declare const sequelize: Sequelize;

export { db, sequelize };
