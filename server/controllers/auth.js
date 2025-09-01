import User from "../models/User.js";
import { hashPassword } from "../utils/auth.js";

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

export { register };
