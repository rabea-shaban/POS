import jwt from "jsonwebtoken";
import User from "../models/User.js";

// 🔐 إنشاء التوكن
const createToken = (res, userID) => {
  const token = jwt.sign({ id: userID }, process.env.JWT_SECRET, {
    expiresIn: "16d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // 🔥 مهم
    sameSite: "strict",
    maxAge: 16 * 24 * 60 * 60 * 1000,
  });

  return token;
};

// 📝 Register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // 🔍 validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = await User.create({ name, email, password });

    const token = createToken(res, newUser._id);

    res.status(201).json({
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role, // 🔥 مهم
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔐 Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 validation
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = createToken(res, user._id);

    res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 👤 Get Profile
const getMe = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🚪 Logout
const logoutUser = (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: "Logged out successfully" });
};

export { getMe, loginUser, logoutUser, registerUser };
