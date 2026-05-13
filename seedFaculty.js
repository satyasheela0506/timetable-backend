import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Faculty from './models/Faculty.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/timetableDB';

const facultyToInsert = [
  { name: 'a', subject: 'ADS', email: 'a@example.com' },
  { name: 'b', subject: 'DBMS', email: 'b@example.com' },
  { name: 'c', subject: 'FLAT', email: 'c@example.com' },
  { name: 'd', subject: 'FLUTTER', email: 'd@example.com' },
  { name: 'e', subject: 'CN', email: 'e@example.com' },
  { name: 'f', subject: 'CO', email: 'f@example.com' },
  { name: 'g', subject: 'PYTHON', email: 'g@example.com' },
  { name: 'h', subject: 'ADS', email: 'h@example.com' },
  { name: 'i', subject: 'DBMS', email: 'i@example.com' },
  { name: 'j', subject: 'FLAT', email: 'j@example.com' },
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully');
    try {
      for (const faculty of facultyToInsert) {
        await Faculty.updateOne(
          { email: faculty.email },
          { $set: faculty },
          { upsert: true }
        );
      }
      console.log('Faculty updated successfully:', facultyToInsert.map(f => f.name).join(', '));
      
      process.exit(0);
    } catch (error) {
      console.error('Error seeding faculty:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });
