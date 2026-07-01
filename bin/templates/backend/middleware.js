// Backend middleware templates

export const rateLimiterTemplate = () => `import rateLimit from 'express-rate-limit';

// Global API rate limiter — 100 requests per 15 minutes
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});

// Strict limiter for auth endpoints — 5 requests per 15 minutes
// Prevents brute-force attacks on login/forgot-password
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Too many authentication attempts. Please try again after 15 minutes.',
  },
  skipSuccessfulRequests: false,
});
`;

export const errorMiddlewareTemplate = () => `/**
 * Central error handling middleware.
 * Intercepts and normalizes database faults into clean JSON responses.
 */

// 404 — Not Found handler
export const notFound = (req, res, next) => {
  const error = new Error(\`Route not found: \${req.originalUrl}\`);
  res.status(404);
  next(error);
};

// Global error handler
export const errorHandler = (err, req, res, next) => {
  // Default to 500 if status is still 200 (unhandled throw)
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';

  // ─── MongoDB Duplicate Key Error (Code 11000) ──────────────
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = \`An account with that \${field} already exists.\`;
  }

  // ─── Mongoose Validation Error ─────────────────────────────
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const errors = Object.values(err.errors).map((e) => e.message);
    message = errors.length === 1 ? errors[0] : errors.join(', ');
  }

  // ─── Mongoose CastError (Invalid ObjectID) ────────────────
  if (err.name === 'CastError') {
    statusCode = 400;
    message = \`Invalid \${err.path}: \${err.value}\`;
  }

  // ─── JWT Errors ───────────────────────────────────────────
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Please log in again.';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Your session has expired. Please log in again.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
`;

export const authMiddlewareTemplate = () => `import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protect routes — verify JWT from httpOnly cookie
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in httpOnly cookie
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }
    // Fallback: check Authorization header
    else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401);
      throw new Error('Not authorized — no token provided');
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (exclude password)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized — user no longer exists');
    }

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Admin-only route guard — must be used AFTER protect middleware
 */
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Access denied — admin privileges required'));
  }
};
`;
