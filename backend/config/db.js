const mongoose = require('mongoose');

async function connectDB() {
  const maxRetries = 5;
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('✅ MongoDB connected');
      return;
    } catch (error) {
      attempt++;
      console.error(`❌ MongoDB connection failed (attempt ${attempt}):`, error.message);
      if (attempt >= maxRetries) {
        console.error('❌ Exceeded max connection attempts. Exiting.');
        process.exit(1);
      }
      // Exponential backoff: wait 2^attempt seconds
      const delay = Math.pow(2, attempt) * 1000;
      await new Promise(res => setTimeout(res, delay));
    }
  }
}

module.exports = connectDB;
