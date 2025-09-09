import express from 'express';
import { register, logout, login, me } from '../controllers/auth.js';
const router = express.Router();

// Get current user info
router.get('/me', me);
// Register user
router.post('/register', register);
// Login user
router.post('/login', login);
// Logout user
router.get('/logout', logout);

export default router;