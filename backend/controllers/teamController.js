const Team = require("../models/Team");

// @desc    Get all team members
// @route   GET /api/team
exports.getTeam = async (_req, res) => {
  try {
    const team = await Team.find().sort({ order: 1, createdAt: 1 });

    const data = team.map((m) => ({
      id: m.slug,
      name: m.name,
      role: m.role,
      bio: m.bio,
      img: m.img,
    }));

    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("[team] list error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch team",
    });
  }
};
