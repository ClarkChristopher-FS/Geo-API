// routes that connect URLs to controller functions
const express = require("express");
const router = express.Router();

const {
  getGeoData,
  createGeoData,
  getGeoDataById,
} = require("../controllers/geoDataController");

// GET /api/geo-data, fetch from API if lat/lon provided, otherwise get all from database
router.get("/", getGeoData);

// POST /api/geo-data, save new geo data to database
router.post("/", createGeoData);

// GET /api/geo-data/:id, get one specific entry by its ID
router.get("/:id", getGeoDataById);

module.exports = router;
