const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const session = require('express-session');
const passport = require('./src/config/passport');

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:4200',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'techguru_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techguru', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/banner', require('./src/routes/banner.routes'));
app.use('/api/about', require('./src/routes/about.routes'));
app.use('/api/services', require('./src/routes/service.routes'));
app.use('/api/testimonials', require('./src/routes/testimonial.routes'));
app.use('/api/portfolio', require('./src/routes/portfolio.routes'));
app.use('/api/contact', require('./src/routes/contact.routes'));
app.use('/api/footer', require('./src/routes/footer.routes'));
app.use('/api/upload', require('./src/routes/upload.routes'));
app.use('/api/dashboard', require('./src/routes/dashboard.routes'));
app.use('/api/products', require('./src/routes/product.routes'));
app.use('/api/messages', require('./src/routes/message.routes'));
app.use('/api/settings', require('./src/routes/settings.routes'));
app.use('/api/backups', require('./src/routes/backup.routes'));

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static(path.join(__dirname, '../dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../dist', 'index.html'));
  });
}

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
