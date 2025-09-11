import express from 'express';
import { register, logout, login, validateToken } from '../controllers/auth.js';
import { requireSignin } from '../middlewares/auth.js';


const router = express.Router();

// Public routes (no authentication required)
router.post('/register', register);
router.post('/login', login);

// Token validation endpoint (for middleware)
router.get('/validateToken', validateToken);

// Protected routes (authentication required)
router.get('/logout', requireSignin, logout);
// router.get('/current-user', requireSignin, currentUser);

export default router;