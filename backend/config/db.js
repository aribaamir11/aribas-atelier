const mongoose = require("mongoose");

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cachedPromise) {
    const uri = process.env.MONGO_URI;
    if (!uri || uri.includes("your_mongodb_connection_string")) {
      throw new Error("MONGO_URI is missing or still a placeholder in backend environment variables");
    }

    cachedPromise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  }

  try {
    const conn = await cachedPromise;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    cachedPromise = null;
    console.error("❌ DB Connection Error:", error.message);
    if (!process.env.VERCEL && require.main === module) {
      process.exit(1);
    }
    throw error;
  }
};

module.exports = connectDB;
