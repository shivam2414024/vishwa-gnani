import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Member from '../models/Member.js';
import Program from '../models/Program.js';

const router = express.Router();

const uploadDir = path.join(process.cwd(), 'server', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// --- PROGRAM ROUTES ---

router.get('/programs', async (req, res) => {
  try {
    const programs = await Program.find().sort({ createdAt: -1 });
    res.status(200).json(programs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch programs' });
  }
});

router.post('/admin/program', async (req, res) => {
  try {
    const { title, description, category, date } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const newProgram = new Program({
      title,
      description,
      category: category || 'program',
      date
    });

    await newProgram.save();
    res.status(201).json({ message: 'Program added successfully!', program: newProgram });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add program' });
  }
});

// --- MEMBER ROUTES ---

router.post(['/admin/member', '/member'], upload.single('image'), async (req, res) => {
  try {
    const { name, role, imageUrl } = req.body;
    const memberImage = req.file ? `uploads/${req.file.filename}` : imageUrl;

    if (!name || !role) {
      return res.status(400).json({ message: 'Name and role are required' });
    }

    const newMember = await Member.create({ 
      name, 
      role, 
      image: memberImage 
    });

    res.status(201).json({ message: 'Member added successfully', member: newMember });
  } catch (error) {
    console.error('Error saving member:', error);
    res.status(500).json({ message: 'Server error saving member' });
  }
});

router.get(['/admin/members', '/members'], async (req, res) => {
  try {
    const members = await Member.find();
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching members' });
  }
});

router.delete(['/admin/member/:id', '/member/:id'], async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Member removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error deleting member' });
  }
});

export default router;