const mongoose = require('mongoose');
const Settings = require('../models/settings.model');
const config = require('../config/config');

// Connect to MongoDB
mongoose.connect(config.db.uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected for settings seed'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Default settings data
const defaultSettings = {
  general: {
    siteName: 'TechGuru',
    siteDescription: 'Your IT solutions partner',
    contactEmail: 'contact@techguru.com',
    phoneNumber: '+1 (123) 456-7890',
    address: '123 Tech Street, IT City, 12345',
    socialMedia: {
      facebook: 'https://facebook.com/techguru',
      twitter: 'https://twitter.com/techguru',
      instagram: 'https://instagram.com/techguru',
      linkedin: 'https://linkedin.com/company/techguru'
    },
    businessHours: {
      monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      saturday: { isOpen: false, openTime: '10:00', closeTime: '15:00' },
      sunday: { isOpen: false, openTime: '10:00', closeTime: '15:00' }
    }
  },
  appearance: {
    defaultTheme: 'light',
    primaryColor: '#ff4906',
    customCss: '',
    logo: '',
    favicon: ''
  },
  seo: {
    metaTitle: 'TechGuru - IT Solutions & Services',
    metaDescription: 'TechGuru provides professional IT services and solutions for businesses of all sizes.',
    metaKeywords: 'IT services, tech solutions, web development, cybersecurity',
    ogTitle: 'TechGuru - IT Solutions & Services',
    ogDescription: 'Professional IT services and solutions for businesses of all sizes.',
    ogImage: '',
    robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin/',
    googleAnalyticsId: ''
  },
  notifications: {
    newUser: true,
    newMessage: true,
    newOrder: true,
    browserNotifications: false,
    email: 'admin@techguru.com'
  },
  backup: {
    frequency: 'weekly',
    dayOfWeek: '1',
    dayOfMonth: '1',
    time: '00:00',
    sendNotification: true
  }
};

// Seed settings
const seedSettings = async () => {
  try {
    // Check if settings already exist
    const existingSettings = await Settings.findOne();
    
    if (existingSettings) {
      console.log('Settings already exist. Updating...');
      
      // Update existing settings
      await Settings.findByIdAndUpdate(existingSettings._id, defaultSettings);
      console.log('Settings updated successfully');
    } else {
      console.log('No settings found. Creating new settings...');
      
      // Create new settings
      await Settings.create(defaultSettings);
      console.log('Settings created successfully');
    }
    
    // Disconnect from MongoDB
    mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding settings:', error);
    mongoose.disconnect();
    process.exit(1);
  }
};

// Run the seed function
seedSettings();
