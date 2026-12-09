const Service = require("../models/Service");

// @desc    Get all services
// @route   GET /api/services
exports.getServices = async (_req, res) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: 1 });

    const data = services.map((s) => ({
      id: s.slug,
      title: s.title,
      desc: s.desc,
      img: s.img,
      icon: s.icon,
    }));

    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("[services] list error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch services",
    });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
exports.getServiceById = async (req, res) => {
  try {
    const service =
      (await Service.findOne({ slug: req.params.id })) ||
      (await Service.findById(req.params.id).catch(() => null));

    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    return res.json({
      success: true,
      data: {
        id: service.slug,
        title: service.title,
        desc: service.desc,
        img: service.img,
        icon: service.icon,
      },
    });
  } catch (error) {
    console.error("[services] get error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch service",
    });
  }
};
