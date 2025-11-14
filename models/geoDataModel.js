// data model that stores weather/geo data in MongoDB
const mongoose = require("mongoose");

const geoDataSchema = new mongoose.Schema(
  {
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    locationName: {
      type: String,
      required: true,
      trim: true,
    },
    weatherData: {
      type: Object,
      required: true,
    },
    apiSource: {
      type: String,
      default: "Open-Meteo",
    },
  },
  {
    // Automatically adds createdAt and updatedAt
    timestamps: true, 
  }
);

module.exports = mongoose.model("GeoData", geoDataSchema);
