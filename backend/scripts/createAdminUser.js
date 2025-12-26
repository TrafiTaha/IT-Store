const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../src/models/user.model');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/techguru';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
  createAdminUser();
}).catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

async function createAdminUser() {
  try {
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('Admin user already exists:', existingAdmin.email);
      process.exit(0);
    }

    const adminUser = new User({
      name: 'taha',
      email: 'tahaamoun2004@gmail.com',
      password: 'tahataha2003', // You should change this password after first login
      role: 'admin'
    });

    await adminUser.save();
    console.log('Admin user created with email: admin@example.com and password: Admin@123');
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}
