const mongoose = require('mongoose');
const Product = require('../models/product.model');
const config = require('../config/config');

// Connect to MongoDB
mongoose.connect(config.mongoose.url, config.mongoose.options)
  .then(() => {
    console.log('Connected to MongoDB');
    seedProducts();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });

const newProducts = [
  // Mobile Devices Category
  {
    name: 'Enterprise Smartphone E1',
    description: 'Business-grade smartphone with enhanced security features and long battery life',
    price: 899.99,
    discountPrice: 849.99,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnRwaG9uZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Mobile Devices',
    features: ['6.7" AMOLED Display', 'Enhanced Security Suite', '5G Connectivity', '5000mAh Battery', 'Enterprise Management'],
    inStock: true,
    rating: 4.6,
    new: true
  },
  {
    name: 'Rugged Tablet RT8',
    description: 'Durable tablet for field work in harsh environments with IP68 water and dust resistance',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cnVnZ2VkJTIwdGFibGV0fGVufDB8fDB8fHww',
    category: 'Mobile Devices',
    features: ['10.1" Sunlight Readable Display', 'IP68 Water/Dust Resistant', 'Military-Grade Drop Protection', 'Barcode Scanner', 'Hot-Swappable Battery'],
    inStock: true,
    rating: 4.8,
    bestseller: true
  },
  {
    name: 'Mobile Device Management Suite',
    description: 'Comprehensive MDM solution for enterprise mobile device fleet management',
    price: 499.99,
    discountPrice: 449.99,
    image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9iaWxlJTIwZGV2aWNlJTIwbWFuYWdlbWVudHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Mobile Devices',
    features: ['Remote Device Management', 'App Distribution', 'Security Policy Enforcement', 'Asset Tracking', 'Remote Wipe'],
    inStock: true,
    rating: 4.7
  },
  
  // Peripherals Category
  {
    name: 'Ergonomic Mechanical Keyboard',
    description: 'Professional split keyboard with mechanical switches for comfortable all-day typing',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVjaGFuaWNhbCUyMGtleWJvYXJkfGVufDB8fDB8fHww',
    category: 'Peripherals',
    features: ['Split Ergonomic Design', 'Cherry MX Brown Switches', 'Programmable Keys', 'RGB Backlighting', 'Wrist Rest'],
    inStock: true,
    rating: 4.6
  },
  {
    name: 'Precision Wireless Mouse',
    description: 'High-precision wireless mouse with customizable buttons and ergonomic design',
    price: 89.99,
    discountPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2lyZWxlc3MlMjBtb3VzZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Peripherals',
    features: ['25,000 DPI Sensor', '8 Programmable Buttons', 'Ergonomic Design', '70-hour Battery Life', 'Bluetooth & 2.4GHz'],
    inStock: true,
    rating: 4.7,
    bestseller: true
  },
  {
    name: 'Professional Document Scanner',
    description: 'High-speed duplex scanner for efficient document digitization and management',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9jdW1lbnQlMjBzY2FubmVyfGVufDB8fDB8fHww',
    category: 'Peripherals',
    features: ['60 ppm Scan Speed', 'Automatic Document Feeder', 'Duplex Scanning', 'OCR Software', 'Network Sharing'],
    inStock: true,
    rating: 4.8,
    new: true
  },
  
  // IT Services Category
  {
    name: 'Network Infrastructure Audit',
    description: 'Comprehensive assessment of your network infrastructure with detailed recommendations',
    price: 1999.99,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmV0d29ya3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'IT Services',
    features: ['Network Topology Mapping', 'Security Assessment', 'Performance Analysis', 'Detailed Report', 'Improvement Recommendations'],
    inStock: true,
    rating: 4.9
  },
  {
    name: 'Cloud Migration Service',
    description: 'End-to-end service for migrating your infrastructure to the cloud with minimal disruption',
    price: 4999.99,
    discountPrice: 4499.99,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2xvdWQlMjBzdG9yYWdlfGVufDB8fDB8fHww',
    category: 'IT Services',
    features: ['Assessment & Planning', 'Data Migration', 'Application Modernization', 'Testing & Validation', 'Post-Migration Support'],
    inStock: true,
    rating: 4.8,
    bestseller: true
  },
  {
    name: 'Managed IT Support Plan',
    description: 'Comprehensive IT support service with 24/7 helpdesk and proactive monitoring',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SVQlMjBzdXBwb3J0fGVufDB8fDB8fHww',
    category: 'IT Services',
    features: ['24/7 Helpdesk Support', 'Proactive Monitoring', 'Security Management', 'Regular Maintenance', 'Monthly Reporting'],
    inStock: true,
    rating: 4.7,
    new: true
  }
];

// Function to seed products
async function seedProducts() {
  try {
    // Insert products
    const result = await Product.insertMany(newProducts);
    console.log(`Successfully added ${result.length} new products to the database`);
    
    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}
