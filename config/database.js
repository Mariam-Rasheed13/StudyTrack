const mongoose = require('mongoose');

// Connect the application to MongoDB Atlas.
function connectDB() {
  const db = mongoose.connect(process.env.MONGODB_URI);
  return db;
}

module.exports = connectDB;