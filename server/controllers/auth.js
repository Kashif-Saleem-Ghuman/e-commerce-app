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
    res.status(400).json({ message: error.message });
  }
};

export { register };
