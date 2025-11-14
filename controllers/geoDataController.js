// controller that handles HTTP logic for geo data routes
const GeoData = require("../models/geoDataModel");

// Get weather data from Open-Meteo API or grab all from MongoDB
const getGeoData = async (req, res) => {
  try {
    const { lat, lon, startDate, endDate } = req.query;

    // If lat/lon provided, fetch fresh weather data from Open-Meteo API
    if (lat && lon) {
      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`;
      const response = await fetch(apiUrl);

      if (!response.ok) {
        return res
          .status(response.status)
          .json({ message: "Failed to fetch weather data from API" });
      }

      const weatherData = await response.json();

      return res.status(200).json({
        location: {
          latitude: lat,
          longitude: lon,
        },
        weather: weatherData,
      });
    }

    // No lat/lon provided, get all data from MongoDB with optional date filtering
    let query = {};
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        query.createdAt.$lte = new Date(endDate);
      }
    }

    const allGeoData = await GeoData.find(query).select("-__v");
    res.status(200).json(allGeoData);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Save geo data to MongoDB
const createGeoData = async (req, res) => {
  try {
    const { latitude, longitude, locationName, weatherData } = req.body;

    if (!latitude || !longitude || !locationName || !weatherData) {
      return res.status(400).json({
        message:
          "Latitude, longitude, locationName, and weatherData are required",
      });
    }

    // Create new document and save to MongoDB
    const newGeoData = new GeoData({
      latitude,
      longitude,
      locationName,
      weatherData,
    });

    const savedData = await newGeoData.save();

    res.status(201).json({
      message: "Geo data saved successfully",
      id: savedData._id,
      data: savedData,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get one specific geo data entry by its ID
const getGeoDataById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find document by ID in MongoDB
    const geoData = await GeoData.findById(id).select("-__v");

    if (!geoData) {
      return res.status(404).json({ message: "Geo data not found" });
    }

    res.status(200).json(geoData);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getGeoData,
  createGeoData,
  getGeoDataById,
};
