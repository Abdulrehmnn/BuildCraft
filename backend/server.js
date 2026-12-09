const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db");

const contactRoutes = require("./routes/contact");
const newsletterRoutes = require("./routes/newsletter");
const projectsRoutes = require("./routes/projects");
const servicesRoutes = require("./routes/services");
const testimonialsRoutes = require("./routes/testimonials");
const teamRoutes = require("./routes/team");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      process.env.FRONTEND_URL,
    ].filter(Boolean),
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "BuildCraft MERN API",
    docs: "Use /api/* endpoints",
    endpoints: [
      "GET  /api/health",
      "POST /api/contact",
      "GET  /api/contact",
      "POST /api/newsletter",
      "GET  /api/newsletter",
      "GET  /api/projects",
      "GET  /api/projects/:id",
      "GET  /api/services",
      "GET  /api/services/:id",
      "GET  /api/testimonials",
      "GET  /api/team",
    ],
  });
});

app.get("/api", (_req, res) => {
  res.redirect("/");
});

app.get("/api/health", (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  res.json({
    success: true,
    message: "BuildCraft MERN API is running",
    database: dbStatus[dbState] || "unknown",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/contact", contactRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/team", teamRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, _req, res, _next) => {
  console.error("[error]", err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`BuildCraft backend running on http://localhost:${PORT}`);
      console.log("MongoDB-backed endpoints ready:");
      console.log("  GET  /api/health");
      console.log("  POST /api/contact");
      console.log("  GET  /api/contact");
      console.log("  POST /api/newsletter");
      console.log("  GET  /api/projects");
      console.log("  GET  /api/services");
      console.log("  GET  /api/testimonials");
      console.log("  GET  /api/team");
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
