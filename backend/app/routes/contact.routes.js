const { requireApiKey } = require("../middleware/auth");
const { createRateLimiter } = require("../middleware/rateLimit");

module.exports = app => {
  const contacts = require("../controllers/contact.controller.js");
  const router = require("express").Router();

  const contactRateLimiter = createRateLimiter({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 60
  });

  router.post("/", contactRateLimiter, contacts.create);
  router.get("/", requireApiKey, contacts.findAll);

  app.use("/api/contact", router);
};
