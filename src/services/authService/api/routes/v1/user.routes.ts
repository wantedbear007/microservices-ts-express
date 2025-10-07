/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */


import { endpoints } from '@deps/foundation';
import { Router } from 'express';
import { getUserDetailsController } from '../../controllers';
import { registerUserAccountController } from '../../controllers/registerUserAccount.controller';

const userRoutes: Router = Router();

const basePath = endpoints.ServiceNames.AUTH;
userRoutes.get(`${basePath}/getAllUsers`, getUserDetailsController);
userRoutes.post(`${basePath}/registerUserAccount`,registerUserAccountController)
export {userRoutes}