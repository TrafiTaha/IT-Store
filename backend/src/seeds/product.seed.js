const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/product.model');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techguru', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB for seeding'))
.catch(err => console.error('MongoDB connection error:', err));

// Sample products data
const products = [
  {
    name: 'Pro Series Laptop X1',
    description: 'Ultra-thin professional laptop with 16GB RAM, 512GB SSD, and 14" 4K display',
    price: 1299.99,
    discountPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Laptops',
    features: ['Intel Core i7', '16GB RAM', '512GB SSD', '14" 4K Display', 'Windows 11 Pro'],
    inStock: true,
    rating: 4.8,
    bestseller: true
  },
  {
    name: 'Enterprise Server S500',
    description: 'High-performance server solution for small to medium businesses with advanced security features',
    price: 2499.99,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2VydmVyfGVufDB8fDB8fHww',
    category: 'Servers',
    features: ['Intel Xeon Processor', '32GB ECC RAM', '4TB RAID Storage', 'Redundant Power Supply', 'Enterprise Security Suite'],
    inStock: true,
    rating: 4.9
  },
  {
    name: 'CyberShield Pro',
    description: 'Complete cybersecurity software suite with real-time threat detection and prevention',
    price: 299.99,
    discountPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3liZXJzZWN1cml0eXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Software',
    features: ['Real-time Threat Detection', 'Firewall Protection', 'Ransomware Shield', 'Password Manager', 'VPN Service'],
    inStock: true,
    rating: 4.7
  },
  {
    name: 'CloudStore Enterprise',
    description: 'Secure cloud storage solution with 5TB capacity and advanced team collaboration features',
    price: 199.99,
    discountPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2xvdWQlMjBzdG9yYWdlfGVufDB8fDB8fHww',
    category: 'Cloud Services',
    features: ['5TB Storage', 'End-to-End Encryption', 'Team Collaboration Tools', 'Automatic Backup', 'File Version History'],
    inStock: true,
    rating: 4.6
  },
  {
    name: 'DataAnalyzer Pro',
    description: 'Advanced data analytics software with AI-powered insights and visualization tools',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGF0YSUyMGFuYWx5dGljc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Software',
    features: ['AI-Powered Analytics', 'Interactive Dashboards', 'Predictive Modeling', 'Data Integration', 'Custom Reporting'],
    inStock: true,
    rating: 4.5
  },
  {
    name: 'SmartOffice Suite',
    description: 'Complete office productivity software with advanced collaboration features',
    price: 149.99,
    discountPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG9mZmljZSUyMHNvZnR3YXJlfGVufDB8fDB8fHww',
    category: 'Software',
    features: ['Word Processing', 'Spreadsheets', 'Presentations', 'Email Client', 'Cloud Integration'],
    inStock: true,
    rating: 4.4
  },
  {
    name: 'NetGuard Pro Router',
    description: 'Enterprise-grade router with advanced security features and high-speed connectivity',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm91dGVyfGVufDB8fDB8fHww',
    category: 'Networking',
    features: ['Wi-Fi 6 Support', 'Firewall Protection', 'VPN Server', 'Parental Controls', 'QoS Management'],
    inStock: false,
    rating: 4.7,
    new: true
  },
  {
    name: 'DevOps Toolkit Pro',
    description: 'Comprehensive development and operations toolkit for modern software teams',
    price: 599.99,
    discountPrice: 549.99,
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGV2b3BzfGVufDB8fDB8fHww',
    category: 'Development Tools',
    features: ['CI/CD Pipeline Tools', 'Container Management', 'Infrastructure as Code', 'Monitoring & Logging', 'Collaboration Tools'],
    inStock: true,
    rating: 4.8,
    new: true
  }
];

// Seed function
const seedProducts = async () => {
  try {
    // Delete existing products
    await Product.deleteMany({});
    console.log('Deleted existing products');

    // Insert new products
    const createdProducts = await Product.insertMany(products);
    console.log(`Inserted ${createdProducts.length} products`);

    // Close connection
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();
