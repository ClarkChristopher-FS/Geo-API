// MongoDB database connection setup
const mongoose = require("mongoose");

// Connect to MongoDB using URI from .env file
const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

module.exports = connectToDatabase;
