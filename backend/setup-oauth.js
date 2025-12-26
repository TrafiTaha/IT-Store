/**
 * Google OAuth Setup Helper
 * 
 * This script helps you set up Google OAuth credentials for your application.
 * It will update your .env file with the credentials you provide.
 * 
 * Usage:
 * node setup-oauth.js
 */

const fs = require('fs');
const readline = require('readline');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n=== Google OAuth Setup Helper ===\n');
console.log('This script will help you set up Google OAuth credentials for your application.');
console.log('You need to have already created a project in the Google API Console.');
console.log('If you haven\'t done so, please visit: https://console.developers.google.com/\n');

console.log('Steps to get your Google OAuth credentials:');
console.log('1. Go to https://console.developers.google.com/');
console.log('2. Create a new project or select an existing one');
console.log('3. Go to "Credentials" in the left sidebar');
console.log('4. Click "Create Credentials" and select "OAuth client ID"');
console.log('5. Select "Web application" as the application type');
console.log('6. Add the following authorized redirect URIs:');
console.log('   - http://localhost:5000/api/auth/google/callback');
console.log('   - http://localhost:4200/auth/callback');
console.log('7. Click "Create"');
console.log('8. Copy the Client ID and Client Secret\n');

rl.question('Enter your Google Client ID: ', (clientId) => {
  if (!clientId) {
    console.log('Client ID cannot be empty. Exiting...');
    rl.close();
    return;
  }

  rl.question('Enter your Google Client Secret: ', (clientSecret) => {
    if (!clientSecret) {
      console.log('Client Secret cannot be empty. Exiting...');
      rl.close();
      return;
    }

    // Update .env file
    const envPath = path.join(__dirname, '.env');
    
    try {
      let envContent = fs.readFileSync(envPath, 'utf8');
      
      // Replace Google OAuth credentials
      envContent = envContent.replace(
        /GOOGLE_CLIENT_ID=.*/,
        `GOOGLE_CLIENT_ID=${clientId}`
      );
      
      envContent = envContent.replace(
        /GOOGLE_CLIENT_SECRET=.*/,
        `GOOGLE_CLIENT_SECRET=${clientSecret}`
      );
      
      fs.writeFileSync(envPath, envContent);
      
      console.log('\n✅ Google OAuth credentials have been updated in your .env file.');
      console.log('✅ You can now use Google authentication in your application.');
      console.log('\nTo test your setup, restart your server and try signing up with Google.');
    } catch (error) {
      console.error('Error updating .env file:', error);
    }
    
    rl.close();
  });
});

rl.on('close', () => {
  process.exit(0);
});
