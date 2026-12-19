const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      // Allow request to continue without user object
      return next();
    }

    if (!process.env.JWT_SECRET) {
      return res.status(503).json({ error: 'Authentication is not configured on this server.' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    // If token is invalid, we still allow the request but without a user object
    // (The chat route will handle whether to block based on guestId)
    next();
  }
};

module.exports = auth;
