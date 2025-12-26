const mongoose = require('mongoose');

const SocialLinkSchema = new mongoose.Schema({
  platform: {
    type: String,
    required: [true, 'Please add a platform name'],
    trim: true
  },
  url: {
    type: String,
    required: [true, 'Please add a URL'],
    trim: true
  },
  icon: {
    type: String,
    required: [true, 'Please add an icon']
  }
});

const FooterLinkSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  url: {
    type: String,
    required: [true, 'Please add a URL'],
    trim: true
  }
});

const FooterColumnSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  links: [FooterLinkSchema]
});

const FooterSchema = new mongoose.Schema({
  logo: {
    type: String
  },
  description: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String,
    trim: true
  },
  socialLinks: [SocialLinkSchema],
  columns: [FooterColumnSchema],
  copyrightText: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field on save
FooterSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Footer', FooterSchema);
