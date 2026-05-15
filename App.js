import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import Student from './models/Student.js';

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mern_data_flow';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// Health check
app.get('/health', (_req, res) => res.json({ ok: true }));

// POST /students
app.post('/students', async (req, res) => {
  try {
    const { name, course } = req.body;

    if (!name || !course) {
      return res.status(400).json({ message: 'name and course are required' });
    }

    const student = await Student.create({ name, course });

    return res.status(201).json({
      message: 'Student saved successfully',
      student,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Server error' });
  }
});

// GET /students
app.get('/students', async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.json(students);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Server error' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

