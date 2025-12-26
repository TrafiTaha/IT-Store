const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// Authenticate token
exports.authenticateToken = async (req, res, next) => {
  let token;

  console.log('Auth headers:', req.headers.authorization);

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
    console.log('Token from Authorization header:', token);
  } else if (req.cookies && req.cookies.token) {
    // Set token from cookie
    token = req.cookies.token;
    console.log('Token from cookies:', token);
  }

  // Make sure token exists
  if (!token) {
    console.log('No token found in request');
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in.'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token decoded:', decoded);

    const user = await User.findById(decoded.id);

    if (!user) {
      console.log('User not found for token');
      return res.status(401).json({
        success: false,
        message: 'User no longer exists'
      });
    }

    console.log('User authenticated:', user.name, user.role);
    req.user = user;

    next();
  } catch (err) {
    console.error('Token verification error:', err.message);

    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. Please log in again.'
      });
    } else if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired. Please log in again.'
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Authentication failed. Please log in again.'
    });
  }
};

// Alias for backward compatibility
exports.protect = exports.authenticateToken;

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role ${req.user.role} is not authorized to access this route`
      });
    }
    next();
  };
};

// Check if user is admin
exports.isAdmin = (req, res, next) => {
  console.log('Checking admin status for user:', req.user ? req.user._id : 'No user');

  if (!req.user) {
    console.log('No user found in request for admin check');
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in.'
    });
  }

  console.log('User role:', req.user.role);

  if (req.user.role !== 'admin') {
    console.log('User is not an admin');
    return res.status(403).json({
      success: false,
      message: 'Admin privileges required to access this resource'
    });
  }

  console.log('Admin access granted');
  next();
};
