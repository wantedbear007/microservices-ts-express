/*
 * KaiFoundry: @charumehta0215, @wantedbear007
 * This source code is part of the Sporran Wallet.
 */

import { Router } from 'express';
import {
	googleLogin,
	googleCallback,
	googleVerify,
} from '../../controllers/auth/google.controller';

const authRoutes: Router = Router();

// Route to initiate Google OAuth flow
authRoutes.get('/google', googleLogin);

// Callback route for Google OAuth
authRoutes.get('/google/callback', googleCallback);

// // Route to verify Google ID token
authRoutes.post('/google/verify', googleVerify);

export { authRoutes };
