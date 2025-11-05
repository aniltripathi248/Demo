const User = require('../models/userModel')

const register = async (req, res) => {
    try {
      const { username, email,contact,address  } = req.body;
  
      if (!username || !email || !contact || !address) {
        return res.status(400).json({ error: "All fields are required" });
      }
       // Check if user already exists by email
       const existingUser = await User.findOne({ email });
       if (existingUser) {
         return res.status(400).json({ error: "User already exists" });
       }
       const newUser = new User({
        username:username,
        email:email,
        contact:contact,
        address:address,
      });
  
      await newUser.save();

      res.status(201).json({ message: "User registered successfully", newUser });
    } catch (error) {
      console.error("Error registering user:", error);
      res.status(500).json({ error: "Server error. Please try again later." });
    }
  };

// GET all users
const getAllUsers = async (_req, res) => {
    try {
      const users = await User.find({}).sort({ createdAt: -1 });
      res.status(200).json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Server error. Please try again later." });
    }
};

module.exports = { register, getAllUsers };