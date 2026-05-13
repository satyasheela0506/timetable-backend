import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/Room.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/timetableDB';

const roomsToInsert = [];
for (let i = 9; i <= 19; i++) {
  roomsToInsert.push({ name: `Room ${i}`, capacity: 60 });
}

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully');
    try {
      for (const room of roomsToInsert) {
        await Room.updateOne(
          { name: room.name },
          { $set: room },
          { upsert: true }
        );
      }
      console.log(`Rooms added/updated successfully: Room 9 to Room 19`);
      
      process.exit(0);
    } catch (error) {
      console.error('Error seeding rooms:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });
