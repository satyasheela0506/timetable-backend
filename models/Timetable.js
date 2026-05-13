import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema({
  className: {
    type: String,
    required: true
  },
  section: {
    type: String,
    required: true,
    enum: ['A', 'B', 'C', 'D', 'E']
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: true
  },
  day: {
    type: String,
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  },
  timeSlot: {
    type: String,
    required: true
  }
}, { timestamps: true });

export default mongoose.model('Timetable', timetableSchema);
