const User = require('../models/user.model');

/**
 * Helper function to get token from model, create cookie and send response
 * @param {Object} user - User object
 * @param {Number} statusCode - HTTP status code
 * @param {Object} res - Express response object
 * @param {String} redirectPath - Path to redirect to after authentication
 */
const sendTokenResponse = (user, statusCode, res, redirectPath = '/home') => {
  // Create token
  const token = user.getSignedJwtToken();

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    success: true,
    token,
    user,
    redirectPath
  });
};

/**
 * @desc    Authenticate with Google
 * @route   POST /api/auth/social-auth
 * @access  Public
 */
exports.socialAuth = async (req, res) => {
  try {
    const { provider, token } = req.body;

    if (!provider || !token) {
      return res.status(400).json({
        success: false,
        error: 'Please provide provider and token'
      });
    }

    // In a real implementation, we would verify the token with the provider
    // For now, we'll simulate the process

    // Create a mock profile based on the provider
    let profile;
    let providerId;

    if (provider === 'google') {
      // Simulate Google profile data
      providerId = `google-${Date.now()}`;
      profile = {
        name: 'Google User',
        email: `google.user.${Date.now()}@example.com`
      };
    } else if (provider === 'facebook') {
      // Simulate Facebook profile data
      providerId = `facebook-${Date.now()}`;
      profile = {
        name: 'Facebook User',
        email: `facebook.user.${Date.now()}@example.com`
      };
    } else {
      return res.status(400).json({
        success: false,
        error: 'Invalid provider'
      });
    }

    // Check if user already exists with this email
    let user = await User.findOne({ email: profile.email });

    if (user) {
      // User exists, update provider details
      user.provider = provider;
      user.providerId = providerId;
      await user.save();
    } else {
      // Create new user
      user = await User.create({
        name: profile.name,
        email: profile.email,
        password: Math.random().toString(36).slice(-8), // Generate random password
        provider,
        providerId
      });
    }

    // Determine redirect path based on user role
    let redirectPath = '/home';
    if (user.role === 'admin') {
      redirectPath = '/admin';
    }

    sendTokenResponse(user, 200, res, redirectPath);
  } catch (err) {
    console.error('Social auth error:', err);
    res.status(500).json({
      success: false,
      error: 'Server error during social authentication'
    });
  }
};
