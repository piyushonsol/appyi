import mongoose from "mongoose";
import config from "./index.js";
import logger from "./logger.js";
// this is a mongoose configuration file that connects to the MongoDB database using the URI specified in the config file.
//  It exports the mongoose instance for use in other parts of the application.

class Mongoconnection {
  constructor() {
    this.connection = null;
  }

  async connect() {
    try {
      if (this.connection) {
        logger.info("MongoDB already connected");
        return this.connection;
      }
      this.connection = await mongoose.connect(config.mongo.URI, {
        dbName: config.mongo.DB_NAME || "myapp",
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      logger.info("MongoDB connected successfully");
    } catch (error) {
      logger.error(`MongoDB connection error: ${error.message}`);
      process.exit(1);
    }
  }
}
