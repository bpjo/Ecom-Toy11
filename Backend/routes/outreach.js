const express = require("express");
const router = express.Router();
const UserOutreach = require("../models/UserOutreach");

// ✅ POST - Submit a new message/review
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Validate message length
    if (message.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Message must be at least 10 characters long",
      });
    }

    const newOutreach = new UserOutreach({
      name,
      email,
      message,
      status: "new",
    });

    const savedOutreach = await newOutreach.save();

    res.status(201).json({
      success: true,
      message: "Message received successfully!",
      data: savedOutreach,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error submitting message",
      error: error.message,
    });
  }
});

// ✅ GET - Fetch all messages (Admin only)
router.get("/admin/all", async (req, res) => {
  try {
    const messages = await UserOutreach.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching messages",
      error: error.message,
    });
  }
});

// ✅ GET - Fetch single message by ID
router.get("/:id", async (req, res) => {
  try {
    const message = await UserOutreach.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching message",
      error: error.message,
    });
  }
});

// ✅ PUT - Mark message as read/replied
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["new", "read", "replied"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const message = await UserOutreach.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message updated",
      data: message,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating message",
      error: error.message,
    });
  }
});

// ✅ DELETE - Delete message
router.delete("/:id", async (req, res) => {
  try {
    const message = await UserOutreach.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
      data: message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting message",
      error: error.message,
    });
  }
});

module.exports = router;
