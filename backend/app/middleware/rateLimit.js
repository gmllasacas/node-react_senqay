/**
 * Create an in-memory fixed-window rate limiter middleware.
 * @param {object} [options]
 * @param {number} [options.windowMs=900000] Window duration in milliseconds.
 * @param {number} [options.max=60] Max requests per IP per window.
 */
function createRateLimiter(options = {}) {
  const windowMs = options.windowMs || 15 * 60 * 1000;
  const max = options.max || 60;
  const hits = new Map();

  return function rateLimiter(req, res, next) {
    const now = Date.now();
    const key = req.ip || req.socket?.remoteAddress || "unknown";
    const entry = hits.get(key);

    if (!entry || now >= entry.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= max) {
      return res.status(429).json({
        message: "Too many requests, please try again later."
      });
    }

    entry.count += 1;
    return next();
  };
}

module.exports = {
  createRateLimiter
};
