const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const {
  register,
  login,
  getMe,
  forgotPassword,
  resetPassword,
  updateDetails,
  updatePassword
} = require('../controllers/auth.controller');

const { socialAuth } = require('../controllers/social-auth.controller');

const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controller');

const router = express.Router();

const { protect, authenticateToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.post('/social-auth', socialAuth);
router.get('/me', protect, getMe);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:resettoken', resetPassword);
router.put('/update-details', protect, updateDetails);
router.put('/update-password', protect, updatePassword);

// Debug route to check environment variables (remove in production)
router.get('/check-env', (req, res) => {
  res.json({
    googleConfigured: !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET,
    facebookConfigured: !!process.env.FACEBOOK_APP_ID && !!process.env.FACEBOOK_APP_SECRET,
    nodeEnv: process.env.NODE_ENV,
    clientUrl: process.env.CLIENT_URL
  });
});

// Google OAuth Routes
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Generate JWT token
    const token = req.user.getSignedJwtToken();

    // Determine redirect path based on user role
    let redirectPath = '/home';
    if (req.user.role === 'admin') {
      redirectPath = '/admin';
    }

    // Redirect to frontend with token
    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:4200'}/auth/callback?token=${token}&redirectPath=${redirectPath}`);
  }
);

// Facebook OAuth Routes
router.get('/facebook',
  passport.authenticate('facebook', { scope: ['email'] })
);

router.get('/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: '/login' }),
  (req, res) => {
    // Generate JWT token
    const token = req.user.getSignedJwtToken();

    // Determine redirect path based on user role
    let redirectPath = '/home';
    if (req.user.role === 'admin') {
      redirectPath = '/admin';
    }

    // Redirect to frontend with token
    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:4200'}/auth/callback?token=${token}&redirectPath=${redirectPath}`);
  }
);

// User management routes (admin only)
// Temporarily removing isAdmin middleware for testing
router.get('/users', authenticateToken, getUsers);
router.get('/users/:id', authenticateToken, getUser);
router.post('/users', authenticateToken, createUser);
router.put('/users/:id', authenticateToken, updateUser);
router.delete('/users/:id', authenticateToken, deleteUser);

module.exports = router;
