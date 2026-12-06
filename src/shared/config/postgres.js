import pg from "pg";
import logger from "./logger.js";

const { Pool } = pg;

/**
 * This is a PostgreSQL configuration file that connects to the PostgreSQL database using the connection parameters specified in the environment variables or default values.
 * It exports the PostgreSQL connection pool for use in other parts of the application.
 *
 */

class PostgresConfig {
  constructor() {
    this.pool = null;
  }

  getpool() {
    if (!this.pool) {
      this.pool = new Pool({
        user: process.env.PG_USER || "postgres",
        host: process.env.PG_HOST || "localhost",
        database: process.env.PG_DATABASE || "myapp",
        password: process.env.PG_PASSWORD || "password",
        port: process.env.PG_PORT || 5432,
        max: process.env.PG_MAX || 20, // maximum number of clients in the pool
        idleTimeoutMillis: process.env.PG_IDLE_TIMEOUT || 30000, // how long a client is allowed to remain idle before being closed
        connectionTimeoutMillis: process.env.PG_CONNECTION_TIMEOUT || 2000, // how long to wait for a new client connection before timing out
      });

      this.pool.on("connect", () => {
        console.log(
          `PostgreSQL connected successfully ${process.env.PG_HOST}:${process.env.PG_PORT}/${process.env.PG_DATABASE}`,
        );
      });

      this.pool.on("error", (err) => {
        console.error(`PostgreSQL connection error: ${err.message}`);
        process.exit(1);
      });

      logger.info(
        `PostgreSQL connected successfully ${process.env.PG_HOST}:${process.env.PG_PORT}/${process.env.PG_DATABASE}`,
      );
      return this.pool;
    }
  }
  async testConnection() {
    try {
      const pool = this.getpool();
      const client = await pool.connect();
      const result = await client.query("SELECT NOW()");
      client.release();
      logger.info(`pg connection test successful: ${result.rows[0].now}`);
    } catch (err) {
      logger.error(`pg connection test failed: ${err.message}`);
      throw err;
    }
  }

  async query(text, params) {
    const pool = this.getpool();
    const start = Date.now();
    try {
      const res = await pool.query(text, params);
      const duration = Date.now() - start;
      logger.info(`Executed query: ${text} in ${duration}ms`);
      return res;
    } catch (err) {
      logger.error(`Error executing query: ${text} - ${err.message}`);
      throw err;
    }
  }

  async close() {
    if (this.pool) {
      await this.pool.end();
      this.pool = null;
      logger.info("PostgreSQL connection pool closed");
    }
  }
}

export default new PostgresConfig();
