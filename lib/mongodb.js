import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;
// const MONGODB_URI = "mongodb+srv://dangeorgios:dangeorgios@cluster0.z8bev.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// if (!MONGODB_URI) throw new Error('MONGODB_URI not set');

let cached = global.mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    console.log("🔌 Connecting to MongoDB...");
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  console.log("✅ MongoDB connected");
  return cached.conn;
}
