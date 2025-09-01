import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { register } from '../controllers/auth.js';
const router = express.Router();

// Register user
router.post('/register', register);


export default router;