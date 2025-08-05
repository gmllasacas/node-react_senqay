/**
 * Register all application route modules on the Express app.
 * @param {import("express").Express} app
 */
module.exports = app => {
  require("./contact.routes")(app);
};
