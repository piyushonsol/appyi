// this is global configuration file for the application
import dotenv from "dotenv";
dotenv.config();

const config = {
  //server configuration
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",

  mongo: {
    URI: process.env.MONGO_URI || "mongodb://localhost:27017/myapp",
    DB_NAME: process.env.MONGO_DB_NAME || "myapp",
  },

  jwt: {
    SECRET: process.env.JWT_SECRET || "bittutabahi56545411@@343",
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || "24h",
  },

  postgres: {
    HOST: process.env.POSTGRES_HOST || "localhost",
    PORT: process.env.POSTGRES_PORT || 5432,
    USER: process.env.POSTGRES_USER || "postgres",
    PASSWORD: process.env.POSTGRES_PASSWORD || "password",
    DATABASE: process.env.POSTGRES_DB || "myapp",
  },

  rabbitmq: {
    url: process.env.RABBITMQ_URL || "amqp://localhost:5672",
    //amqp is a protocol for message queuing, and the default port for RabbitMQ is 5672
    queue: process.env.RABBITMQ_QUEUE || "myapp_queue",
    // Whether to enable publisher confirms (true or false)
    // this is useful for ensuring that messages are successfully published to the queue
    publisherconfirm: process.env.RABBITMQ_PUBLISHER_CONFIRM === "true",
    retryAttempts: Number(process.env.RABBITMQ_RETRY_ATTEMPTS || 5),
    retryDelay: Number(process.env.RABBITMQ_RETRY_DELAY || 1000),
  },

  rateLimit: {
    windowMs: process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000, // 15 minutes
    maxRequests: process.env.RATE_LIMIT_MAX_REQUESTS || 100, // limit each IP to 100 requests per windowMs
  },
};

export default config;
