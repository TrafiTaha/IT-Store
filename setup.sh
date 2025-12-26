#!/bin/bash

# Install backend dependencies
cd backend
npm install

# Create admin user
node src/scripts/create-admin.js

# Start the backend server
npm start
