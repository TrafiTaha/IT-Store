# Setting Up OAuth Authentication

This guide will help you set up Google and Facebook OAuth authentication for your TechGuru IT Solutions website.

## Google OAuth Setup

1. Go to the [Google API Console](https://console.developers.google.com/)
2. Create a new project or select an existing one
3. Go to "Credentials" in the left sidebar
4. Click "Create Credentials" and select "OAuth client ID"
5. Select "Web application" as the application type
6. Add a name for your OAuth client
7. Add the following authorized JavaScript origins:
   - `http://localhost:4200`
   - Your production URL (if applicable)
8. Add the following authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback`
   - `http://localhost:4200/auth/callback`
   - Your production redirect URLs (if applicable)
9. Click "Create"
10. Copy the Client ID and Client Secret

### Update Your .env File

You can either manually update your `.env` file or use the provided setup script:

#### Option 1: Manual Update

Open the `backend/.env` file and update the following variables:

```
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

#### Option 2: Use the Setup Script

Run the following command in your terminal:

```bash
cd backend
node setup-oauth.js
```

Follow the prompts to enter your Google Client ID and Client Secret.

## Facebook OAuth Setup

1. Go to the [Facebook Developers](https://developers.facebook.com/)
2. Create a new app or select an existing one
3. Go to "Settings" > "Basic"
4. Copy the App ID and App Secret
5. Go to "Products" > "Facebook Login" > "Settings"
6. Add the following OAuth Redirect URIs:
   - `http://localhost:5000/api/auth/facebook/callback`
   - `http://localhost:4200/auth/callback`
   - Your production redirect URLs (if applicable)
7. Save changes

### Update Your .env File

Open the `backend/.env` file and update the following variables:

```
FACEBOOK_APP_ID=your_facebook_app_id_here
FACEBOOK_APP_SECRET=your_facebook_app_secret_here
```

## Testing Your OAuth Setup

1. Restart your backend server
2. Visit the debug route to check if your OAuth credentials are properly loaded:
   - `http://localhost:5000/api/auth/check-env`
3. Try signing up with Google or Facebook on your website

## Troubleshooting

If you encounter issues with OAuth authentication:

1. Check the server logs for error messages
2. Verify that your OAuth credentials are correctly set in the `.env` file
3. Make sure your authorized redirect URIs are correctly configured in the Google/Facebook developer consoles
4. Ensure your application is using HTTPS if required by the OAuth provider
5. Check that your OAuth consent screen is properly configured

## Security Considerations

- Never commit your OAuth credentials to version control
- Use environment variables to store sensitive information
- Consider using a secrets management solution for production environments
- Implement proper CSRF protection for OAuth flows
- Validate OAuth tokens on the server side
