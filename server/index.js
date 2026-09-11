import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import Routes
import adminRoutes from './routes/admin.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

// FIXED: Serve uploaded files correctly from current directory's 'uploads' folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/vishwa-gnani')
  .then(() => console.log('MongoDB Connected Successfully to vishwa-gnani'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// Mount Routes
app.use('/api', adminRoutes);
app.use('/api/auth', authRoutes);

// Default Root Route
app.get('/', (req, res) => {
  res.send('Vishwa Gnani Trust API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});