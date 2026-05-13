import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Subject from './models/Subject.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/timetableDB';

const subjectsToInsert = [
  { name: 'ADS', code: 'ADS' },
  { name: 'DBMS', code: 'DBMS' },
  { name: 'FLAT', code: 'FLAT' },
  { name: 'FLUTTER', code: 'FLUTTER' },
  { name: 'CN', code: 'CN' },
  { name: 'CO', code: 'CO' },
  { name: 'PYTHON', code: 'PYTHON' },
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully');
    try {
      for (const subject of subjectsToInsert) {
        await Subject.updateOne(
          { code: subject.code },
          { $set: subject },
          { upsert: true }
        );
      }
      console.log('Subjects updated successfully:', subjectsToInsert.map(s => s.name).join(', '));
      
      process.exit(0);
    } catch (error) {
      console.error('Error seeding subjects:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });
