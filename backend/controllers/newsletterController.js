const Newsletter = require("../models/Newsletter");

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter
exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email?.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const normalized = email.trim().toLowerCase();
    const existing = await Newsletter.findOne({ email: normalized });

    if (existing) {
      if (!existing.isActive) {
        existing.isActive = true;
        await existing.save();
      }

      return res.json({
        success: true,
        message: "You're already subscribed.",
      });
    }

    const subscriber = await Newsletter.create({ email: normalized });

    return res.status(201).json({
      success: true,
      message: "Successfully subscribed to the newsletter.",
      data: { id: subscriber._id },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.json({
        success: true,
        message: "You're already subscribed.",
      });
    }

    console.error("[newsletter] subscribe error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to subscribe",
    });
  }
};

// @desc    Get all subscribers
// @route   GET /api/newsletter
exports.getSubscribers = async (_req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    console.error("[newsletter] list error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch subscribers",
    });
  }
};
