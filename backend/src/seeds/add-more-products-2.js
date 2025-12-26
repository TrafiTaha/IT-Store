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
  // Networking Category
  {
    name: 'Enterprise WiFi System',
    description: 'Complete wireless networking solution for office environments with mesh technology',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1551703599-2a5a565a2c15?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d2lmaXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Networking',
    features: ['Mesh WiFi Technology', 'Multi-SSID Support', 'Traffic Prioritization', 'Guest Network', 'Advanced Security'],
    inStock: true,
    rating: 4.7,
    new: true
  },
  {
    name: 'Network Security Gateway',
    description: 'All-in-one security appliance with firewall, VPN, and intrusion prevention',
    price: 1299.99,
    discountPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmlyZXdhbGx8ZW58MHx8MHx8fDA%3D',
    category: 'Networking',
    features: ['Next-Gen Firewall', 'Site-to-Site VPN', 'Intrusion Prevention', 'Content Filtering', 'Traffic Analysis'],
    inStock: true,
    rating: 4.8,
    bestseller: true
  },
  {
    name: 'Managed Network Switch',
    description: '24-port gigabit managed switch with PoE+ for enterprise networks',
    price: 799.99,
    image: 'https://images.unsplash.com/photo-1648731909429-8c9e8e0e1d58?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmV0d29yayUyMHN3aXRjaHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Networking',
    features: ['24 Gigabit Ports', 'PoE+ on All Ports', 'VLAN Support', 'Link Aggregation', 'QoS Management'],
    inStock: false,
    rating: 4.6
  },

  // Security Category
  {
    name: 'Video Surveillance System',
    description: 'Complete IP camera system with 4K resolution and AI-powered motion detection',
    price: 1499.99,
    discountPrice: 1399.99,
    image: 'https://images.unsplash.com/photo-1557317605-7457348f748d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2VjdXJpdHklMjBjYW1lcmF8ZW58MHx8MHx8fDA%3D',
    category: 'Security',
    features: ['4K Resolution', 'AI Motion Detection', 'Night Vision', 'Cloud Storage', 'Mobile App Access'],
    inStock: true,
    rating: 4.7
  },
  {
    name: 'Biometric Access Control',
    description: 'Fingerprint and facial recognition system for secure facility access',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1614064642639-e398cf05badb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlvbWV0cmljfGVufDB8fDB8fHww',
    category: 'Security',
    features: ['Fingerprint Scanner', 'Facial Recognition', 'RFID Card Reader', 'Mobile Access', 'Audit Trails'],
    inStock: true,
    rating: 4.9,
    new: true
  },
  {
    name: 'Enterprise Data Encryption',
    description: 'Full disk and file-level encryption solution for enterprise data protection',
    price: 599.99,
    discountPrice: 549.99,
    image: 'https://images.unsplash.com/photo-1614064642372-9d0d27bf0a0e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZW5jcnlwdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Security',
    features: ['Full Disk Encryption', 'File-Level Encryption', 'Key Management', 'Remote Wipe', 'Compliance Reporting'],
    inStock: true,
    rating: 4.8
  },

  // Hardware Category
  {
    name: 'Professional Workstation PC',
    description: 'High-end desktop computer for professional 3D modeling, video editing, and data analysis',
    price: 2999.99,
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGVza3RvcCUyMGNvbXB1dGVyfGVufDB8fDB8fHww',
    category: 'Hardware',
    features: ['Intel Core i9', '64GB RAM', '2TB SSD + 4TB HDD', 'NVIDIA RTX 4090', 'Liquid Cooling'],
    inStock: true,
    rating: 4.9,
    bestseller: true
  },
  {
    name: 'Ultra-Wide Curved Monitor',
    description: '49-inch curved ultrawide monitor for immersive productivity and gaming',
    price: 1299.99,
    discountPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dWx0cmF3aWRlJTIwbW9uaXRvcnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Hardware',
    features: ['49" Ultrawide Display', '5120x1440 Resolution', '1ms Response Time', '144Hz Refresh Rate', 'HDR Support'],
    inStock: true,
    rating: 4.7,
    new: true
  },
  {
    name: 'Enterprise NAS Storage',
    description: '8-bay network attached storage solution for business data management',
    price: 1799.99,
    image: 'https://images.unsplash.com/photo-1606161290889-77950be90c9a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmFzJTIwc3RvcmFnZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Hardware',
    features: ['8-Bay Hot-Swappable', 'RAID 0/1/5/6/10', '10GbE Networking', 'Hardware Encryption', 'Cloud Backup'],
    inStock: true,
    rating: 4.8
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
