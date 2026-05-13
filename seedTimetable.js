import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/Room.js';
import Faculty from './models/Faculty.js';
import Subject from './models/Subject.js';
import Timetable from './models/Timetable.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/timetableDB';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const timeSlots = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:15 AM - 12:15 PM',
  '01:00 PM - 02:00 PM',
  '02:00 PM - 03:00 PM',
  '03:15 PM - 04:15 PM',
  '04:15 PM - 05:15 PM'
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully');
    try {
      // Create dummy rooms using upsert
      const roomsToInsert = [
        { name: 'Room 101', capacity: 60 },
        { name: 'Room 102', capacity: 60 },
        { name: 'Lab 1', capacity: 40 }
      ];
      
      const rooms = [];
      for (const room of roomsToInsert) {
        const updatedRoom = await Room.findOneAndUpdate(
          { name: room.name },
          { $set: room },
          { upsert: true, new: true }
        );
        rooms.push(updatedRoom);
      }
      console.log('Rooms updated successfully');

      // Fetch existing faculty and subjects
      const facultyList = await Faculty.find({});
      const subjectList = await Subject.find({});

      if (facultyList.length === 0 || subjectList.length === 0) {
        throw new Error('Please seed subjects and faculty first!');
      }

      // Helper function to pick a random item from an array
      const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

      const timetableEntries = [];

      // Generate timetable for 1 week for multiple sections
      const sections = ['A', 'B', 'C', 'D', 'E'];

      for (const section of sections) {
        for (const day of days) {
          for (const slot of timeSlots) {
            const faculty = getRandomItem(facultyList);
            // Find the subject that matches the faculty's subject string
            const subject = subjectList.find(s => s.code === faculty.subject || s.name === faculty.subject) || getRandomItem(subjectList);
            const room = getRandomItem(rooms);

            timetableEntries.push({
              className: 'Year 3 CS',
              section: section,
              subject: subject._id,
              faculty: faculty._id,
              room: room._id,
              day: day,
              timeSlot: slot
            });
          }
        }
      }

      for (const entry of timetableEntries) {
        await Timetable.updateOne(
          { className: entry.className, section: entry.section, day: entry.day, timeSlot: entry.timeSlot },
          { $set: entry },
          { upsert: true }
        );
      }
      console.log(`Successfully generated/updated one week timetable for sections A-E (${timetableEntries.length} sessions).`);

      process.exit(0);
    } catch (error) {
      console.error('Error generating timetable:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });
