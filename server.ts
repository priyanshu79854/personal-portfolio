import dotenv from 'dotenv';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';
import { seedDatabase } from './src/config/seeder.js';

// Load environment variables
dotenv.config();

const PORT = 3000;
const HOST = '0.0.0.0';

async function bootstrap() {
  console.log('🚀 Starting Full-Stack Personal Portfolio Website...');

  // Initialize DB Connection (with resilient fallback check inside)
  const isConnected = await connectDB();

  if (isConnected) {
    // Run DB Auto-Seeding if connected
    await seedDatabase();
  }

  // Bind and start listening
  app.listen(PORT, HOST, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Server is successfully running!`);
    console.log(`💻 Local Access:      http://localhost:${PORT}`);
    console.log(`🌐 Network Access:    http://${HOST}:${PORT}`);
    console.log(`📂 Project Mode:      ${process.env.NODE_ENV || 'development'}`);
    console.log(`======================================================\n`);
  });
}

bootstrap().catch((error) => {
  console.error('💥 Failed to bootstrap server:', error);
  process.exit(1);
});
