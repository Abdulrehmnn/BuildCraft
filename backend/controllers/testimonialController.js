const Testimonial = require("../models/Testimonial");

// @desc    Get all testimonials
// @route   GET /api/testimonials
exports.getTestimonials = async (_req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: 1 });

    const data = testimonials.map((t) => ({
      id: t.slug,
      quote: t.quote,
      name: t.name,
      role: t.role,
      img: t.img,
      rating: t.rating,
    }));

    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("[testimonials] list error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials",
    });
  }
};
