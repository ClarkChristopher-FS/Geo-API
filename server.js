// Load environment variables from .env file
require("dotenv").config();
const http = require("http");
const app = require("./app/index");
const connectToDatabase = require("./config/database");

// Connect to MongoDB first, then start the server
const startServer = async () => {
  try {
    await connectToDatabase();

    const server = http.createServer(app);

    server.listen(process.env.PORT, () => {
      console.log(`Server listening on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
