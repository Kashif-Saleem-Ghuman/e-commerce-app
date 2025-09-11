import User from "../models/User.js";
import { hashPassword } from "../utils/auth.js";
import { comparePassword, storeToken } from "../utils/auth.js";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
  try {
    console.log(req.body);

    const { username, email, password, firstName, lastName } = req.body;
    const hashedPassword = await hashPassword(password);
    const user = new User({
      username,
      email,
      password: hashedPassword,
      firstName,
      lastName,
    });
    await user.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle MongoDB duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
        return res.status(400).json({ message: `${field.charAt(0).toUpperCase() + field.slice(1)} is already taken` });
      
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    
    // Generic error
    res.status(400).json({ message: 'Registration failed. Please try again.' });
  }
};


const login = async (req, res) => {
  try{
    // check if the user exists
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user){
      return res.status(400).json({ message: 'User not found' });
    }
    // check if the password is correct
    const isMatch = await comparePassword(password, user.password);
    if(!isMatch){
      return res.status(400).json({ message: 'Invalid password' });
    }
    // generate a token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    // store the token in the http only cookie
    storeToken(res, token);
    // send user as json response
    // set password to undefined
    user.password = undefined;
    // send user as json response and a message
    res.status(200).json({ user, message: 'Login successful', success: true });

  }catch(error){
    console.error('Login error:', error);
    res.status(400).json({ message: 'Login failed. Please try again.' });
  }
}



// Logout user
const logout = async(req, res)=>{
  try{
    console.log('Logout user');
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful', success: true });
  } catch(error){
    console.error('Logout error:', error);
    res.status(400).json({ message: 'Logout failed. Please try again.', success: false });
  }

}

// Get current user
 const currentUser = async(req, res) =>{
  try{
    const user = await User.findById(req.user.id).select('-password');
    console.log('Current user:', user);
    res.status(200).json({ user, success: true });
  }catch(err){
    console.error('Current user error:', err);
    res.status(400).json({ message: 'Current user failed. Please try again.', success: false });
  }
}
// Validate JWT token (for middleware)
const validateToken = async (req, res) => {
  console.log('Validate token called in controller');
  console.log('Request path:', req.path);
  console.log('Request method:', req.method);
  try {
    // Get token from cookies
    const token = req.cookies.token;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user by ID from token
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });

  } catch (error) {
    console.error('Token validation error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

export { register, login, logout, validateToken, currentUser };
