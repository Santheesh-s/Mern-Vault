// Backend config/db.js template
export const dbConfigTemplate = () => `import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Mongoose 7+ no longer needs these options, but they're safe to include
    });

    console.log(\`  ✔ MongoDB connected: \${conn.connection.host}\`);
  } catch (error) {
    console.error(\`  ✖ MongoDB connection failed: \${error.message}\`);
    process.exit(1);
  }

  // Graceful shutdown handlers
  mongoose.connection.on('disconnected', () => {
    console.warn('  ⚠ MongoDB disconnected. Attempting to reconnect...');
  });

  mongoose.connection.on('error', (err) => {
    console.error(\`  ✖ MongoDB error: \${err.message}\`);
  });

  process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('\\n  MongoDB connection closed due to app termination');
    process.exit(0);
  });
};
`;
