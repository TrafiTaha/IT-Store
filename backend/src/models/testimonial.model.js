const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  position: {
    type: String,
    trim: true,
    maxlength: [50, 'Position cannot be more than 50 characters']
  },
  company: {
    type: String,
    trim: true,
    maxlength: [50, 'Company cannot be more than 50 characters']
  },
  image: {
    type: String
  },
  quote: {
    type: String,
    required: [true, 'Please add a quote'],
    trim: true
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  order: {
    type: Number,
    default: 0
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
TestimonialSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Testimonial', TestimonialSchema);
