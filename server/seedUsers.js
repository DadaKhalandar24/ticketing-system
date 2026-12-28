import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import { buildSeedAdminConfig } from './utils/seedConfig.js';

dotenv.config();

async function seedUsers() {
  try {
    const admin = buildSeedAdminConfig(process.env);

    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is required');
    }

    await mongoose.connect(process.env.MONGODB_URI);

    const existingUser = await User.findOne({
      email: admin.email
    });

    if (existingUser) {
      console.log('Admin account already exists. No changes made.');
      return;
    }

    await new User(admin).save();

    console.log('Admin account created successfully.');
  } catch (error) {
    console.error('User seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seedUsers();
