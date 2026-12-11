import mongoose from 'mongoose';

/**
 * Establishes a reusable Mongoose connection to MongoDB Atlas.
 * Fails fast with a clear message if MONGODB_URI is missing or unreachable.
 */
export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri || !uri.trim()) {
    throw new Error('MONGODB_URI is not defined in environment variables.');
  }

  // Avoid opening duplicate connections if already connected (useful in tests/hot-reload)
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  // Log only the cluster host, never the connection string (which contains credentials)
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn.connection;
}

/**
 * Gracefully closes the active Mongoose connection.
 */
export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
