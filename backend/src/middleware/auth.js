const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace(/^Bearer\s+/i, '');

  if (!token) {
    // Allow routes that support guest access to continue without a user.
    return next();
  }

  if (!process.env.JWT_SECRET) {
    return res.status(503).json({ error: 'Authentication is not configured on this server.' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError' || error.name === 'NotBeforeError') {
      return res.status(401).json({ error: 'Invalid or expired authentication token.' });
    }
    return next(error);
  }
};

module.exports = auth;
