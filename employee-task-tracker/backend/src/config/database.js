require('dotenv').config();
const mongoose = require('mongoose');

const getMongoURI = () => {
  const env = process.env.NODE_ENV || 'development';
  
  if (env === 'test') {
    return process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/employee_tracker_test';
  }
  
  if (env === 'production') {
    return process.env.MONGO_URI || process.env.MONGODB_URI;
  }
  
  // For development, try to connect to local MongoDB
  // If not available, provide helpful error message
  return process.env.MONGO_URI || 'mongodb://localhost:27017/employee_tracker';
};

const connectDB = async () => {
  try {
    const mongoURI = getMongoURI();
    console.log(`Attempting to connect to MongoDB...`);
    
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    
    console.log(`✓ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('\n📋 MongoDB is not running. Please choose one of these options:\n');
    console.error('Option 1: Install MongoDB locally');
    console.error('  - Windows: choco install mongodb');
    console.error('  - Mac: brew install mongodb-community');
    console.error('  - Or download from: https://www.mongodb.com/try/download/community\n');
    console.error('Option 2: Use Docker');
    console.error('  - Run: docker run -d -p 27017:27017 --name mongodb mongo:7\n');
    console.error('Option 3: Use MongoDB Atlas (Cloud)');
    console.error('  - Sign up at: https://www.mongodb.com/cloud/atlas');
    console.error('  - Get connection string and update MONGO_URI in .env\n');
    console.error('See MONGODB_SETUP.md for detailed instructions.\n');
    process.exit(1);
  }
};

module.exports = { connectDB, mongoose };
