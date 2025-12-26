/**
 * OAuth Credentials Fix Script
 * 
 * This script will help you fix your OAuth credentials by directly updating the .env file
 * and verifying that the environment variables are properly loaded.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Path to .env file
const envPath = path.join(__dirname, '.env');

console.log('\n=== OAuth Credentials Fix Script ===\n');
console.log('This script will help you fix your OAuth credentials.');
console.log('It will update your .env file and verify that the environment variables are properly loaded.\n');

// Check if .env file exists
if (!fs.existsSync(envPath)) {
  console.error('Error: .env file not found at', envPath);
  console.log('Creating a new .env file...');
  
  // Create a basic .env file
  const basicEnvContent = `MONGODB_URI=mongodb://localhost:27017/techguru
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:4200

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=30d

# Session Configuration
SESSION_SECRET=techguru_session_secret_key

# Google OAuth Configuration
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Facebook OAuth Configuration
FACEBOOK_APP_ID=
FACEBOOK_APP_SECRET=
`;
  
  fs.writeFileSync(envPath, basicEnvContent);
  console.log('Created a new .env file at', envPath);
}

// Read the current .env file
let envContent = fs.readFileSync(envPath, 'utf8');
console.log('Current .env file content:');
console.log('---------------------------');
console.log(envContent);
console.log('---------------------------\n');

rl.question('Enter your Google Client ID: ', (clientId) => {
  if (!clientId) {
    console.log('No Client ID provided. Skipping Google OAuth setup.');
    rl.close();
    return;
  }

  rl.question('Enter your Google Client Secret: ', (clientSecret) => {
    if (!clientSecret) {
      console.log('No Client Secret provided. Skipping Google OAuth setup.');
      rl.close();
      return;
    }

    // Update the .env file with the new credentials
    // First, check if the variables already exist in the file
    if (envContent.includes('GOOGLE_CLIENT_ID=')) {
      // Replace existing values
      envContent = envContent.replace(/GOOGLE_CLIENT_ID=.*/, `GOOGLE_CLIENT_ID=${clientId}`);
      envContent = envContent.replace(/GOOGLE_CLIENT_SECRET=.*/, `GOOGLE_CLIENT_SECRET=${clientSecret}`);
    } else {
      // Add new values
      envContent += `\n# Google OAuth Configuration\nGOOGLE_CLIENT_ID=${clientId}\nGOOGLE_CLIENT_SECRET=${clientSecret}\n`;
    }

    // Write the updated content back to the .env file
    fs.writeFileSync(envPath, envContent);
    
    console.log('\n✅ Google OAuth credentials have been updated in your .env file.');
    console.log('Updated .env file content:');
    console.log('---------------------------');
    console.log(fs.readFileSync(envPath, 'utf8'));
    console.log('---------------------------\n');
    
    // Verify that the environment variables can be loaded
    console.log('Verifying environment variables...');
    try {
      // Load the updated .env file
      require('dotenv').config({ path: envPath });
      
      console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? '✅ Loaded' : '❌ Not loaded');
      console.log('GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? '✅ Loaded' : '❌ Not loaded');
      
      if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
        console.log('\n✅ Environment variables loaded successfully!');
        console.log('You can now restart your server and try signing up with Google.');
      } else {
        console.log('\n❌ Environment variables not loaded properly.');
        console.log('Please check your .env file and make sure it\'s in the correct location.');
      }
    } catch (error) {
      console.error('Error verifying environment variables:', error);
    }
    
    rl.close();
  });
});

rl.on('close', () => {
  console.log('\nThank you for using the OAuth Credentials Fix Script!');
  process.exit(0);
});
