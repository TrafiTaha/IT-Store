const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const User = require('../models/user.model');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables directly to ensure they're available
dotenv.config({ path: path.join(__dirname, '../../.env') });

// Serialize user for the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from the session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Google OAuth Strategy
console.log('Checking Google OAuth credentials...');
console.log('GOOGLE_CLIENT_ID exists:', !!process.env.GOOGLE_CLIENT_ID);
console.log('GOOGLE_CLIENT_SECRET exists:', !!process.env.GOOGLE_CLIENT_SECRET);
console.log('GOOGLE_CLIENT_ID value:', process.env.GOOGLE_CLIENT_ID ? 'Set (starts with ' + process.env.GOOGLE_CLIENT_ID.substring(0, 5) + '...)' : 'Not set');
console.log('GOOGLE_CLIENT_SECRET value:', process.env.GOOGLE_CLIENT_SECRET ? 'Set (starts with ' + process.env.GOOGLE_CLIENT_SECRET.substring(0, 3) + '...)' : 'Not set');

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  console.log('Initializing Google OAuth strategy with credentials');
  // Real Google strategy with actual credentials
  passport.use('google', new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
      scope: ['profile', 'email']
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        console.log('Google authentication successful, profile:', profile.id);
        // Check if user already exists
        let user = await User.findOne({
          $or: [
            { providerId: profile.id, provider: 'google' },
            { email: profile.emails[0].value }
          ]
        });

        if (user) {
          console.log('Existing user found:', user.email);
          // If user exists but was not created with Google, update provider info
          if (user.provider !== 'google') {
            user.provider = 'google';
            user.providerId = profile.id;
            await user.save();
            console.log('Updated user provider info');
          }
          return done(null, user);
        }

        console.log('Creating new user from Google profile');
        // Create new user
        const newUser = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          password: Math.random().toString(36).slice(-8), // Generate random password
          provider: 'google',
          providerId: profile.id,
          avatar: profile.photos[0].value
        });

        return done(null, newUser);
      } catch (err) {
        console.error('Error in Google authentication:', err);
        return done(err, null);
      }
    }
  ));
  console.log('Google OAuth strategy initialized with provided credentials');
} else {
  // Dummy strategy that always fails
  console.log('Creating dummy Google strategy that will fail authentication attempts');
  passport.use('google', {
    name: 'google',
    authenticate: function(req, options) {
      console.log('Dummy Google strategy called - failing with 501');
      return this.fail({ message: 'Google OAuth credentials not configured on the server' }, 501);
    }
  });
  console.warn('Google OAuth credentials not found in environment variables. Using dummy strategy that will fail authentication attempts.');
}

// Facebook OAuth Strategy
if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
  // Real Facebook strategy with actual credentials
  passport.use('facebook', new FacebookStrategy({
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: "/api/auth/facebook/callback",
      profileFields: ['id', 'displayName', 'photos', 'email']
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user already exists
        let user = await User.findOne({
          $or: [
            { providerId: profile.id, provider: 'facebook' },
            { email: profile.emails[0].value }
          ]
        });

        if (user) {
          // If user exists but was not created with Facebook, update provider info
          if (user.provider !== 'facebook') {
            user.provider = 'facebook';
            user.providerId = profile.id;
            await user.save();
          }
          return done(null, user);
        }

        // Create new user
        const newUser = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          password: Math.random().toString(36).slice(-8), // Generate random password
          provider: 'facebook',
          providerId: profile.id,
          avatar: profile.photos[0].value
        });

        return done(null, newUser);
      } catch (err) {
        console.error('Error in Facebook authentication:', err);
        return done(err, null);
      }
    }
  ));
  console.log('Facebook OAuth strategy initialized with provided credentials');
} else {
  // Dummy strategy that always fails
  passport.use('facebook', {
    name: 'facebook',
    authenticate: function(req, options) {
      return this.fail({ message: 'Facebook OAuth credentials not configured on the server' }, 501);
    }
  });
  console.warn('Facebook OAuth credentials not found in environment variables. Using dummy strategy that will fail authentication attempts.');
}

module.exports = passport;
