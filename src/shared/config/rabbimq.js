import ampq from "amqplib";
import config from "./config.js";
import logger from "./logger.js";

class RabbitMQConfig {
  constructor() {
    this.connection = null;
    this.isconnecting = false;
    this.channel = null;
  }

  async connect() {
    if (this.channel) {
      return this.channel;
    }

    if (!this.isconnecting) {
      try {
        this.connection = await ampq.connect(config.rabbitmq.url);
        this.channel = await this.connection.createChannel();
        logger.info(`RabbitMQ connected successfully ${config.rabbitmq.url}`);
      } catch (err) {
        logger.error(`RabbitMQ connection error: ${err.message}`);
        process.exit(1);
      }
    }
  }

  async getChannel() {
    if (!this.channel) {
      await this.connect();
    }
    return this.channel;
  }

  async close() {
    if (this.channel) {
      await this.channel.close();
      this.channel = null;
    }
  }
}
