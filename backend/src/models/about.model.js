const mongoose = require('mongoose');

const StatSchema = new mongoose.Schema({
  label: {
    type: String,
    required: [true, 'Please add a label'],
    trim: true,
    maxlength: [50, 'Label cannot be more than 50 characters']
  },
  value: {
    type: Number,
    required: [true, 'Please add a value']
  },
  percentage: {
    type: Number
  }
});

const FeatureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [50, 'Title cannot be more than 50 characters']
  },
  icon: {
    type: String,
    required: [true, 'Please add an icon']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [200, 'Description cannot be more than 200 characters']
  }
});

const AboutSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  subtitle: {
    type: String,
    trim: true,
    maxlength: [200, 'Subtitle cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    trim: true
  },
  image: {
    type: String
  },
  stats: [StatSchema],
  features: [FeatureSchema],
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
AboutSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('About', AboutSchema);
