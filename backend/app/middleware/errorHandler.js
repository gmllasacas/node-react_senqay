/**
 * Handle unmatched routes with a 404 JSON response.
 */
function notFoundHandler(req, res) {
  res.status(404).json({ message: "Route not found." });
}

/**
 * Centralized Express error-handling middleware.
 */
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Internal server error."
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
