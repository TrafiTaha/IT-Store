// Database configuration
const dbConfig = {
  uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/techguru',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 27017,
  name: process.env.DB_NAME || 'techguru',
  username: process.env.DB_USERNAME || '',
  password: process.env.DB_PASSWORD || ''
};

// JWT configuration
const jwtConfig = {
  secret: process.env.JWT_SECRET || 'techguru-secret-key',
  expiresIn: process.env.JWT_EXPIRES_IN || '30d'
};

// Server configuration
const serverConfig = {
  port: process.env.PORT || 5000,
  env: process.env.NODE_ENV || 'development'
};

// Export configuration
module.exports = {
  db: dbConfig,
  jwt: jwtConfig,
  server: serverConfig
};
