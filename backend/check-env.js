/**
 * Environment Variables Check Script
 * 
 * This script checks if your environment variables are properly loaded
 * and helps diagnose issues with OAuth configuration.
 */

// Load environment variables
require('dotenv').config();

console.log('\n=== Environment Variables Check ===\n');

// Check Google OAuth credentials
console.log('Google OAuth Credentials:');
console.log('GOOGLE_CLIENT_ID exists:', !!process.env.GOOGLE_CLIENT_ID);
console.log('GOOGLE_CLIENT_ID value:', process.env.GOOGLE_CLIENT_ID ? process.env.GOOGLE_CLIENT_ID.substring(0, 5) + '...' : 'Not set');
console.log('GOOGLE_CLIENT_SECRET exists:', !!process.env.GOOGLE_CLIENT_SECRET);
console.log('GOOGLE_CLIENT_SECRET value:', process.env.GOOGLE_CLIENT_SECRET ? process.env.GOOGLE_CLIENT_SECRET.substring(0, 3) + '...' : 'Not set');

// Check Facebook OAuth credentials
console.log('\nFacebook OAuth Credentials:');
console.log('FACEBOOK_APP_ID exists:', !!process.env.FACEBOOK_APP_ID);
console.log('FACEBOOK_APP_ID value:', process.env.FACEBOOK_APP_ID ? process.env.FACEBOOK_APP_ID.substring(0, 5) + '...' : 'Not set');
console.log('FACEBOOK_APP_SECRET exists:', !!process.env.FACEBOOK_APP_SECRET);
console.log('FACEBOOK_APP_SECRET value:', process.env.FACEBOOK_APP_SECRET ? process.env.FACEBOOK_APP_SECRET.substring(0, 3) + '...' : 'Not set');

// Check other important environment variables
console.log('\nOther Environment Variables:');
console.log('NODE_ENV:', process.env.NODE_ENV || 'Not set');
console.log('CLIENT_URL:', process.env.CLIENT_URL || 'Not set');
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'Not set');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Set' : 'Not set');
console.log('SESSION_SECRET:', process.env.SESSION_SECRET ? 'Set' : 'Not set');

console.log('\n=== Environment File Check ===\n');

const fs = require('fs');
const path = require('path');
const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  // Check for common issues in .env file
  const googleClientIdLine = envContent.split('\n').find(line => line.startsWith('GOOGLE_CLIENT_ID='));
  const googleClientSecretLine = envContent.split('\n').find(line => line.startsWith('GOOGLE_CLIENT_SECRET='));
  
  console.log('GOOGLE_CLIENT_ID line in .env:', googleClientIdLine || 'Not found');
  console.log('GOOGLE_CLIENT_SECRET line in .env:', googleClientSecretLine || 'Not found');
  
  // Check for common issues
  if (googleClientIdLine && googleClientIdLine === 'GOOGLE_CLIENT_ID=') {
    console.log('\n⚠️ Warning: GOOGLE_CLIENT_ID is empty in your .env file');
  }
  
  if (googleClientSecretLine && googleClientSecretLine === 'GOOGLE_CLIENT_SECRET=') {
    console.log('\n⚠️ Warning: GOOGLE_CLIENT_SECRET is empty in your .env file');
  }
} else {
  console.log('⚠️ Warning: .env file not found at', envPath);
}

console.log('\n=== Recommendations ===\n');

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.log('1. Make sure your .env file has the correct Google OAuth credentials');
  console.log('2. There should be no spaces around the equal sign in your .env file');
  console.log('3. Try running the fix-oauth.js script to update your credentials');
  console.log('4. Restart your server after updating the .env file');
} else {
  console.log('✅ Your environment variables appear to be correctly set.');
  console.log('If you\'re still having issues with OAuth authentication:');
  console.log('1. Check that your Google API Console project has the correct redirect URIs');
  console.log('2. Make sure you\'ve enabled the necessary APIs (Google+ API or Google People API)');
  console.log('3. Verify that your OAuth consent screen is properly configured');
}

console.log('\nTo fix your OAuth configuration, run:');
console.log('node fix-oauth.js');
