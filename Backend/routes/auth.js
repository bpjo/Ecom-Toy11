const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const UserLog = require("../models/UserLog");
const { protect } = require("../middleware/auth");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// @route   POST /api/auth/signup
// @desc    Register a user
// @access  Public
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body;

    // Validation
    if (!name || !email || !password || !passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    // Check if user already exists
    let user = await Promise.race([
      User.findOne({ email }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Database timeout")), 8000)
      ),
    ]);

    if (user) {
      return res.status(400).json({
        success: false,
        message: "Email is already in use",
      });
    }

    // Create user
    user = await Promise.race([
      User.create({
        name,
        email,
        password,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Database timeout")), 8000)
      ),
    ]);

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message.includes("timeout")
        ? "Database connection timeout - check MongoDB Atlas IP whitelist"
        : error.message,
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    // Check if user exists
    const user = await Promise.race([
      User.findOne({ email }).select("+password"),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Database timeout")), 8000)
      ),
    ]);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check if password matches
    const isPasswordMatched = await user.comparePassword(password);
    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message.includes("timeout")
        ? "Database connection timeout - check MongoDB Atlas IP whitelist"
        : error.message,
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access  Private
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Private
router.post("/logout", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

// @route   POST /api/auth/log-login
// @desc    Log user login event
// @access  Private
router.post("/log-login", protect, async (req, res) => {
  try {
    const { userId, email, name } = req.body;

    const ipAddress =
      req.headers["x-forwarded-for"] || req.connection.remoteAddress || "N/A";
    const userAgent = req.headers["user-agent"] || "N/A";

    const userLog = await UserLog.create({
      userId,
      email,
      name,
      ipAddress,
      userAgent,
      status: "success",
    });

    res.status(201).json({
      success: true,
      message: "Login logged successfully",
      log: userLog,
    });
  } catch (error) {
    console.error("Log login error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// @route   GET /api/auth/logs
// @desc    Get all user login logs
// @access  Private
router.get("/logs", protect, async (req, res) => {
  try {
    const logs = await UserLog.find().sort({ loginTime: -1 });

    res.status(200).json({
      success: true,
      count: logs.length,
      logs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
