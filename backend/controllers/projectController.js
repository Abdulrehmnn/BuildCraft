const Project = require("../models/Project");

// @desc    Get all projects
// @route   GET /api/projects
exports.getProjects = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};

    if (category && typeof category === "string" && category.toLowerCase() !== "all") {
      filter.category = new RegExp(`^${category}$`, "i");
    }

    const projects = await Project.find(filter).sort({ createdAt: -1 });

    const data = projects.map((p) => ({
      id: p.slug,
      title: p.title,
      category: p.category,
      location: p.location,
      area: p.area,
      year: p.year,
      img: p.img,
      description: p.description,
      featured: p.featured,
    }));

    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("[projects] list error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
exports.getProjectById = async (req, res) => {
  try {
    const project =
      (await Project.findOne({ slug: req.params.id })) ||
      (await Project.findById(req.params.id).catch(() => null));

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    return res.json({
      success: true,
      data: {
        id: project.slug,
        title: project.title,
        category: project.category,
        location: project.location,
        area: project.area,
        year: project.year,
        img: project.img,
        description: project.description,
        featured: project.featured,
      },
    });
  } catch (error) {
    console.error("[projects] get error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch project",
    });
  }
};
