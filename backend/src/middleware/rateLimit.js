const rateLimit = require('express-rate-limit');

// Basic global limiter: 100 requests / 15 minutes per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});

module.exports = { apiLimiter };
