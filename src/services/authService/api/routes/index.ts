/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Router } from 'express';
import { authRoutes, userRoutes } from './v1';
// export * from './v1';

// v1 routes
const v1Routes: Router = Router();

v1Routes.use(authRoutes);
v1Routes.use(userRoutes)

export { v1Routes };
