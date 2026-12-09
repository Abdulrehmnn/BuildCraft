const Contact = require("../models/Contact");

// @desc    Create contact message
// @route   POST /api/contact
exports.createContact = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, projectDetails } = req.body;

    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !projectDetails?.trim()) {
      return res.status(400).json({
        success: false,
        message: "First name, last name, email, and project details are required.",
      });
    }

    const contact = await Contact.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || null,
      projectDetails: projectDetails.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Message received. We'll get back to you within 24 hours.",
      data: { id: contact._id },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors)[0]?.message || "Validation failed",
      });
    }

    console.error("[contact] create error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to save contact message",
    });
  }
};

// @desc    Get all contact messages
// @route   GET /api/contact
exports.getContacts = async (_req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error("[contact] list error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact messages",
    });
  }
};
