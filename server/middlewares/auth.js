import { expressjwt as jwt } from 'express-jwt';

// JWT authentication middleware
export const requireSignin = jwt({
  getToken: (req) => req.cookies.token,
  secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
  algorithms: ["HS256"],
});


