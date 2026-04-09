const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/anand-electrical', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Check if owner user already exists
    const existingOwner = await User.findOne({ email: process.env.OWNER_EMAIL });

    if (existingOwner) {
      console.log('Owner user already exists');
      process.exit(0);
    }

    // Create owner user
    const owner = new User({
      name: 'Anand Electrical Owner',
      email: process.env.OWNER_EMAIL,
      password: process.env.OWNER_PASSWORD,
      role: 'owner',
      isActive: true
    });

    await owner.save();

    console.log('Owner user created successfully');
    console.log('Email:', process.env.OWNER_EMAIL);
    console.log('Password:', process.env.OWNER_PASSWORD);

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  }
};

seedDatabase();