import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let isConnected = false;

export async function connectDB(): Promise<boolean> {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.warn('⚠️ WARNING: MONGODB_URI environment variable is not defined in .env.');
    console.log('ℹ️ Running in resilient mode with local in-memory/JSON data fallback.');
    return false;
  }

  try {
    // Set connection options
    mongoose.set('strictQuery', true);
    
    // Attempt connection with a short timeout so it fails fast if offline
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    
    isConnected = true;
    console.log('✅ Successfully connected to MongoDB database!');
    return true;
  } catch (error: any) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.log('ℹ️ Switched to resilient mode with local in-memory/JSON data fallback.');
    isConnected = false;
    return false;
  }
}

export function isDbConnected(): boolean {
  return isConnected && mongoose.connection.readyState === 1;
}
