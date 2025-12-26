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
.then(() => {
  console.log('Connected to MongoDB for seeding');
  seedProducts();
})
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

const newProducts = [
  // Laptops Category
  {
    name: 'UltraBook Pro 15',
    description: 'Premium business laptop with touchscreen display and all-day battery life',
    price: 1599.99,
    discountPrice: 1499.99,
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Laptops',
    features: ['Intel Core i9', '32GB RAM', '1TB SSD', '15.6" 4K Touchscreen', 'Windows 11 Pro', '18-hour battery'],
    inStock: true,
    rating: 4.9,
    new: true
  },
  {
    name: 'Developer Workstation DX7',
    description: 'High-performance laptop designed for software development and content creation',
    price: 2199.99,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bGFwdG9wJTIwY29kaW5nfGVufDB8fDB8fHww',
    category: 'Laptops',
    features: ['AMD Ryzen 9', '64GB RAM', '2TB NVMe SSD', '17" 4K Display', 'NVIDIA RTX 4080', 'Ubuntu Linux'],
    inStock: true,
    rating: 4.7
  },
  {
    name: 'Budget Office Laptop B10',
    description: 'Affordable laptop for everyday office tasks and web browsing',
    price: 699.99,
    discountPrice: 649.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wfGVufDB8fDB8fHww',
    category: 'Laptops',
    features: ['Intel Core i5', '8GB RAM', '256GB SSD', '15.6" Full HD Display', 'Windows 11 Home'],
    inStock: true,
    rating: 4.3
  },

  // Servers Category
  {
    name: 'Cloud Server C1000',
    description: 'Scalable cloud server solution with high availability and disaster recovery',
    price: 3999.99,
    discountPrice: 3799.99,
    image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNlcnZlcnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Servers',
    features: ['Dual Intel Xeon Processors', '128GB ECC RAM', '12TB RAID 10 Storage', 'Redundant Power & Cooling', 'Cloud Management Console'],
    inStock: true,
    rating: 5.0,
    new: true
  },
  {
    name: 'Database Server DB200',
    description: 'Optimized server for high-performance database applications with fast I/O',
    price: 4299.99,
    image: 'https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2VydmVyfGVufDB8fDB8fHww',
    category: 'Servers',
    features: ['AMD EPYC Processor', '256GB ECC RAM', '8TB NVMe SSD Array', 'Enterprise Database Optimization', '24/7 Support'],
    inStock: false,
    rating: 4.8
  },

  // Software Category
  {
    name: 'DevOps Automation Suite',
    description: 'Comprehensive CI/CD pipeline automation software for development teams',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGV2b3BzfGVufDB8fDB8fHww',
    category: 'Software',
    features: ['Automated Testing', 'Continuous Integration', 'Deployment Automation', 'Infrastructure as Code', 'Monitoring & Alerts'],
    inStock: true,
    rating: 4.6,
    bestseller: true
  },
  {
    name: 'Enterprise CRM Solution',
    description: 'Customer relationship management software with AI-powered insights',
    price: 799.99,
    discountPrice: 699.99,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JtfGVufDB8fDB8fHww',
    category: 'Software',
    features: ['Customer Analytics', 'Sales Pipeline Management', 'AI Recommendations', 'Email Marketing', 'Mobile App'],
    inStock: true,
    rating: 4.5
  },
  {
    name: 'Data Analytics Platform',
    description: 'Business intelligence and data visualization software for data-driven decisions',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGF0YSUyMGFuYWx5dGljc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Software',
    features: ['Interactive Dashboards', 'Real-time Analytics', 'Data Integration', 'Predictive Modeling', 'Custom Reports'],
    inStock: true,
    rating: 4.8,
    new: true
  },

  // Cloud Services Category
  {
    name: 'Virtual Desktop Infrastructure',
    description: 'Cloud-based virtual desktop solution for remote work and BYOD environments',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1607706189992-eae578626c86?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVtb3RlJTIwd29ya3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Cloud Services',
    features: ['Windows & Linux Desktops', 'Application Virtualization', 'Secure Remote Access', 'Performance Monitoring', 'User Management'],
    inStock: true,
    rating: 4.7,
    bestseller: true
  },
  {
    name: 'Cloud Backup & Recovery',
    description: 'Enterprise-grade backup solution with rapid disaster recovery capabilities',
    price: 249.99,
    discountPrice: 229.99,
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFja3VwfGVufDB8fDB8fHww',
    category: 'Cloud Services',
    features: ['Automated Backups', 'Point-in-time Recovery', 'Ransomware Protection', 'Compliance Reporting', 'Multi-site Replication'],
    inStock: true,
    rating: 4.9
  }
];

// Function to seed products
async function seedProducts() {
  try {
    // Insert new products
    const createdProducts = await Product.insertMany(newProducts);
    console.log(`Successfully added ${createdProducts.length} new products to the database`);

    // Close connection
    mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    mongoose.connection.close();
    process.exit(1);
  }
}
