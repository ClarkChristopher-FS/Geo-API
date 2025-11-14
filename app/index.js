// Express application setup
const express = require("express");
const geoDataRoutes = require("../routes/geoDataRoutes");

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Geospatial Data API is running" });
});

// Mount API routes
app.use("/api/geo-data", geoDataRoutes);

module.exports = app;

