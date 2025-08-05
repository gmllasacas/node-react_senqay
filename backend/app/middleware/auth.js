/**
 * Require an API key via `x-api-key` or `Authorization: Bearer <key>`
 * whenever `process.env.API_KEY` is configured.
 */
function requireApiKey(req, res, next) {
  const expectedKey = process.env.API_KEY;
  if (!expectedKey) {
    return next();
  }

  const headerKey = req.headers["x-api-key"];
  const authHeader = req.headers.authorization || "";
  const bearerKey = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  const providedKey = headerKey || bearerKey;
  if (providedKey !== expectedKey) {
    return res.status(401).json({ message: "Unauthorized." });
  }

  return next();
}

module.exports = {
  requireApiKey
};
