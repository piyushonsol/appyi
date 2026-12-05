import amqp from "amqplib";
// amqplib is a library for interacting with RabbitMQ
// , which is a message broker that allows applications to communicate with each other by sending and receiving messages.
//  The library provides an API for connecting to a RabbitMQ server, creating channels,
//  and publishing and consuming messages from queues.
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

    if (this.isconnecting) {
      return new Promise((resolve, reject) => {
        const checkConnection = setInterval(() => {
          if (this.channel) {
            clearInterval(checkConnection);
            resolve(this.channel);
          }
        }, 100);
      });
    }
    try {
      this.isconnecting = true;

      logger.info(`Connecting to RabbitMQ at ${config.rabbitmq.url}`);
      this.connection = await amqp.connect(config.rabbitmq.url);
      this.channel = await this.connection.createChannel();

      const dlqname = `${config.rabbitmq.queue}_dlq`; // this is a key for the dead letter queue,
      // which is a queue that holds messages that cannot be processed by the main queue.
      // The dead letter queue is used to handle messages that cannot be delivered to their
      //  intended destination due to errors or other issues.

      await this.channel.assertQueue(dlqname, { durable: true }); // dead letter queue is durable, meaning that it will survive a broker restart and messages will not be lost.

      await this.channel.assertQueue(config.rabbitmq.queue, {
        //normal queue is also durable, meaning that it will survive a broker restart and messages will not be lost.
        durable: true,
        arguments: {
          "x-dead-letter-exchange": "",
          "x-dead-letter-routing-key": dlqname,
        },
      });
      logger.info(`RabbitMQ connected successfully at ${config.rabbitmq.url}`);

      this.connection.on("error", (err) => {
        logger.error(`RabbitMQ connection error: ${err.message}`);
        this.connection = null;
        this.channel = null;
      });

      this.isconnecting = false;
      return this.channel;
    } catch (error) {
      logger.error(`RabbitMQ connection error: ${error.message}`);
      this.isconnecting = false;
      throw error;
    }
  }

  async getChannel() {
    if (!this.channel) {
      await this.connect();
    }
    return this.channel;
  }

  async getstatus() {
    if (!this.connect || !this.channel) {
      return "disconnected";
    }
    if (this.connect.closing) {
      return "closing";
    }
    return "connected";
  }

  async close() {
    try {
      if (this.channel) {
        await this.channel.close();
        this.channel = null;
      }
      if (this.connection) {
        await this.connection.close();
        this.connection = null;
      }
      logger.info("RabbitMQ connection closed");
    } catch (error) {
      logger.error(`RabbitMQ close error: ${error.message}`);
    }
  }
}

export default new RabbitMQConfig();
