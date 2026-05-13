import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/timetableDB';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Basic Route
app.get('/', (req, res) => {
  res.send('Timetable Management System API is running...');
});

// Subject Routes
import Subject from './models/Subject.js';

app.get('/api/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find({});
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

app.post('/api/subjects', async (req, res) => {
  try {
    const { name, code } = req.body;
    const newSubject = new Subject({ name, code });
    await newSubject.save();
    res.status(201).json(newSubject);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
});

// Faculty Routes
import Faculty from './models/Faculty.js';

app.get('/api/faculty', async (req, res) => {
  try {
    const faculty = await Faculty.find({});
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

app.post('/api/faculty', async (req, res) => {
  try {
    const { name, subject, email } = req.body;
    const newFaculty = new Faculty({ name, subject, email });
    await newFaculty.save();
    res.status(201).json(newFaculty);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
});

// Room Routes
import Room from './models/Room.js';

app.get('/api/rooms', async (req, res) => {
  try {
    const rooms = await Room.find({});
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Timetable Routes
import Timetable from './models/Timetable.js';

// Get all timetables (Admin)
app.get('/api/timetable', async (req, res) => {
  try {
    const timetable = await Timetable.find({})
      .populate('subject')
      .populate('faculty')
      .populate('room');
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Get timetable by faculty (Faculty)
app.get('/api/timetable/faculty/:facultyId', async (req, res) => {
  try {
    const timetable = await Timetable.find({ faculty: req.params.facultyId })
      .populate('subject')
      .populate('faculty')
      .populate('room');
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Get timetable by section (Student)
app.get('/api/timetable/section/:section', async (req, res) => {
  try {
    const timetable = await Timetable.find({ section: req.params.section.toUpperCase() })
      .populate('subject')
      .populate('faculty')
      .populate('room');
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Create new timetable entry (Admin)
app.post('/api/timetable', async (req, res) => {
  try {
    const newTimetable = new Timetable(req.body);
    await newTimetable.save();
    res.status(201).json(newTimetable);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
});

// Settings Routes
app.get('/api/days', (req, res) => {
  res.json(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);
});

app.get('/api/timeslots', (req, res) => {
  res.json([
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:15 AM - 12:15 PM',
    '01:00 PM - 02:00 PM',
    '02:00 PM - 03:00 PM',
    '03:15 PM - 04:15 PM',
    '04:15 PM - 05:15 PM'
  ]);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
