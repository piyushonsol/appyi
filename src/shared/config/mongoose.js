import mongoose from "mongoose";
import config from "./index.js";
import logger from "./logger.js";
// this is a mongoose configuration file that connects to the MongoDB database using the URI specified in the config file.
//  It exports the mongoose instance for use in other parts of the application.

class Mongooseconnection {
  constructor() {
    this.connection = null;
  }

  /**
   * This is a singleton design pattern that ensures that only one instance of the mongoose connection is created and used
   * throughout the application.
   * @returns Promise<mongoose.Connection> - A promise that resolves to the mongoose connection instance.
   */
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
      logger.info(`MongoDB connected successfully ${config.mongo.URI}`);

      this.connection = mongoose.connection;
      this.connection.on("error", (err) => {
        logger.error(`MongoDB connection error: ${err.message}`);
        process.exit(1);
      });

      this.connection.on("disconnected", () => {
        logger.warn("MongoDB disconnected");
      });

      return this.connection;
    } catch (error) {
      logger.error(`MongoDB connection error: ${error.message}`);
      process.exit(1);
    }
  }

  async disconnect() {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        logger.info("MongoDB disconnected successfully");
        this.connection = null;
      }
    } catch (error) {
      logger.error(`MongoDB disconnection error: ${error.message}`);
    }
  }
  /**
   *
   * @returns Promise<{mongoose.Connection}>
   */

  getConnection() {
    return this.connection;
  }
}

export default new Mongooseconnection();
