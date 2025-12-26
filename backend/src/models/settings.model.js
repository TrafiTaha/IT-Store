const mongoose = require('mongoose');

// Business Hours Schema
const businessHoursSchema = new mongoose.Schema({
  isOpen: {
    type: Boolean,
    default: false
  },
  openTime: {
    type: String,
    default: '09:00'
  },
  closeTime: {
    type: String,
    default: '17:00'
  }
});

// General Settings Schema
const generalSettingsSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'TechGuru'
  },
  siteDescription: {
    type: String,
    default: 'Your IT solutions partner'
  },
  contactEmail: {
    type: String,
    default: 'contact@techguru.com'
  },
  phoneNumber: {
    type: String,
    default: '+1 (123) 456-7890'
  },
  address: {
    type: String,
    default: '123 Tech Street, IT City, 12345'
  },
  socialMedia: {
    facebook: {
      type: String,
      default: 'https://facebook.com/techguru'
    },
    twitter: {
      type: String,
      default: 'https://twitter.com/techguru'
    },
    instagram: {
      type: String,
      default: 'https://instagram.com/techguru'
    },
    linkedin: {
      type: String,
      default: 'https://linkedin.com/company/techguru'
    }
  },
  businessHours: {
    monday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: true, openTime: '09:00', closeTime: '17:00' })
    },
    tuesday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: true, openTime: '09:00', closeTime: '17:00' })
    },
    wednesday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: true, openTime: '09:00', closeTime: '17:00' })
    },
    thursday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: true, openTime: '09:00', closeTime: '17:00' })
    },
    friday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: true, openTime: '09:00', closeTime: '17:00' })
    },
    saturday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: false, openTime: '10:00', closeTime: '15:00' })
    },
    sunday: {
      type: businessHoursSchema,
      default: () => ({ isOpen: false, openTime: '10:00', closeTime: '15:00' })
    }
  }
});

// Appearance Settings Schema
const appearanceSettingsSchema = new mongoose.Schema({
  defaultTheme: {
    type: String,
    enum: ['light', 'dark'],
    default: 'light'
  },
  primaryColor: {
    type: String,
    default: '#ff4906'
  },
  customCss: {
    type: String,
    default: ''
  },
  logo: {
    type: String,
    default: ''
  },
  favicon: {
    type: String,
    default: ''
  }
});

// SEO Settings Schema
const seoSettingsSchema = new mongoose.Schema({
  metaTitle: {
    type: String,
    default: 'TechGuru - IT Solutions & Services'
  },
  metaDescription: {
    type: String,
    default: 'TechGuru provides professional IT services and solutions for businesses of all sizes.'
  },
  metaKeywords: {
    type: String,
    default: 'IT services, tech solutions, web development, cybersecurity'
  },
  ogTitle: {
    type: String,
    default: 'TechGuru - IT Solutions & Services'
  },
  ogDescription: {
    type: String,
    default: 'Professional IT services and solutions for businesses of all sizes.'
  },
  ogImage: {
    type: String,
    default: ''
  },
  robotsTxt: {
    type: String,
    default: 'User-agent: *\nAllow: /\nDisallow: /admin/'
  },
  googleAnalyticsId: {
    type: String,
    default: ''
  }
});

// Notification Settings Schema
const notificationSettingsSchema = new mongoose.Schema({
  newUser: {
    type: Boolean,
    default: true
  },
  newMessage: {
    type: Boolean,
    default: true
  },
  newOrder: {
    type: Boolean,
    default: true
  },
  browserNotifications: {
    type: Boolean,
    default: false
  },
  email: {
    type: String,
    default: 'admin@techguru.com'
  }
});

// Backup Settings Schema
const backupSettingsSchema = new mongoose.Schema({
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    default: 'weekly'
  },
  dayOfWeek: {
    type: String,
    default: '1'
  },
  dayOfMonth: {
    type: String,
    default: '1'
  },
  time: {
    type: String,
    default: '00:00'
  },
  sendNotification: {
    type: Boolean,
    default: true
  }
});

// Main Settings Schema
const settingsSchema = new mongoose.Schema({
  general: {
    type: generalSettingsSchema,
    default: () => ({})
  },
  appearance: {
    type: appearanceSettingsSchema,
    default: () => ({})
  },
  seo: {
    type: seoSettingsSchema,
    default: () => ({})
  },
  notifications: {
    type: notificationSettingsSchema,
    default: () => ({})
  },
  backup: {
    type: backupSettingsSchema,
    default: () => ({})
  }
}, { timestamps: true });

// Create and export the Settings model
const Settings = mongoose.model('Settings', settingsSchema);

module.exports = Settings;
