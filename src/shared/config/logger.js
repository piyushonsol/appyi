import winston from "winston";
import config from "./index.js";
// this is a logger configuration file that uses the winston library
//  to create a logger instance with different transports and formats based on the environment (production or development).
//  It exports the logger instance for use in other parts of the application.

const logger = winston.createLogger({
  level: config.NODE_ENV === "production" ? "info" : "debug",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.errors({ stack: true }), // this will include the stack trace in the log message if an error is logged
    winston.format.splat(), // this will allow for string interpolation in log messages, so you can use placeholders like %s or %d in your log messages and pass in values to replace them
    winston.format.json(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    }),
  ),
  defaultMeta: { service: "api-monitoring" },

  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/combined.log" }),
  ],
});

if (config.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
  );
}

export default logger;
