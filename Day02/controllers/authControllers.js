const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // create token
    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
    message: "User registered successfully",
    token,
    user: {
          id:   user._id,
          name: user.name,
          email: user.email,
          role:  user.role
          }
        })
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    // create token
    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

      res.json({
               token,
            user: {
              id:   user._id,
              name: user.name,
              email: user.email,
              role:  user.role
            }
          })

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { register, login };