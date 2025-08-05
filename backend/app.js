const express = require("express");
const cors = require("cors");
const { notFoundHandler, errorHandler } = require("./app/middleware/errorHandler");

/**
 * Create and configure an Express application instance.
 * @param {object} [options]
 * @param {string} [options.frontendHost] Allowed CORS origin.
 * @returns {import("express").Express}
 */
function createApp(options = {}) {
  const frontendHost =
    options.frontendHost || process.env.REACT_APP_FRONTEND_HOST || "http://localhost:3000";

  const app = express();

  app.use(cors({ origin: frontendHost }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  require("./app/routes")(app);

  app.get("/", (req, res) => {
    res.json({ message: `frontend_host: ${frontendHost}` });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
module.exports.createApp = createApp;
