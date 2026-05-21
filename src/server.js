const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./config/db");
const logger = require("./config/logger");

dotenv.config({ path: "./.env" });

const port = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(port, () => {
      logger.info(`Server listening on port ${port}`);
    });
  } catch (error) {
    logger.error("Application startup failed", error);
    process.exit(1);
  }
};

startServer();
