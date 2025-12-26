const mongoose = require('mongoose');
const Service = require('../models/service.model');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techguru', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Initial services data
const services = [
  {
    title: 'IT Support & Managed Services',
    description: '24/7 technical support, proactive monitoring, and comprehensive IT management',
    icon: 'icon-technical-support',
    features: ['Remote Support', 'Network Monitoring', 'Preventive Maintenance'],
    order: 1
  },
  {
    title: 'Cybersecurity Solutions',
    description: 'Comprehensive security solutions to protect your business from evolving threats',
    icon: 'icon-idea',
    features: ['Threat Detection', 'Security Audits', 'Employee Training'],
    order: 2
  },
  {
    title: 'Software Development & Integration',
    description: 'Custom software solutions tailored to your business needs and seamless integration',
    icon: 'icon-strategy',
    features: ['Custom Development', 'API Integration', 'Legacy Modernization'],
    order: 3
  },
  {
    title: 'Cloud Computing Services',
    description: 'Secure and scalable cloud solutions to enhance your business operations',
    icon: 'icon-cloud-computing',
    features: ['Cloud Migration', 'Infrastructure Setup', '24/7 Monitoring'],
    order: 4
  },
  {
    title: 'Network Infrastructure',
    description: 'Design, implementation, and maintenance of reliable network infrastructure',
    icon: 'icon-connection',
    features: ['Network Design', 'Implementation', 'Maintenance'],
    order: 5
  }
];

// Seed function
const seedServices = async () => {
  try {
    // First check if services already exist
    const count = await Service.countDocuments();
    
    if (count > 0) {
      console.log(`${count} services already exist in the database. Skipping seeding.`);
      process.exit(0);
    }
    
    // Insert services
    await Service.insertMany(services);
    
    console.log(`${services.length} services successfully seeded to the database`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding services:', error);
    process.exit(1);
  }
};

// Run the seeder
seedServices();
