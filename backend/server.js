const express = require('express');
const cors = require('cors');
require('dotenv').config();
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const therapistRoutes = require('./routes/therapistRoutes');
const adminRoutes = require('./routes/adminRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const messageRoutes = require('./routes/messageRoutes');
const profileRoutes = require('./routes/profileRoutes');
const admin = require('./models/User');

const app = express();
// Security middlewares
app.use(helmet());
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

connectDB().then(async () => {
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassPlain = process.env.ADMIN_PASSWORD || 'admin123';
  const hashed = await bcrypt.hash(adminPassPlain, 10);



  await admin.findOneAndUpdate(
    { email: adminEmail },
    { $setOnInsert: { name: 'Admin', email: adminEmail, password: hashed, role: 'admin' } },
    { upsert: true, new: true }
  );
  console.log('🛠️ Default admin ensured (email/password from env or placeholders)');
});


app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(express.json({ limit: '10mb' }));

app.get('/', (req, res) => res.json({ message: 'Swastha API running' }));
app.use('/api/auth', authRoutes);
app.use('/api/therapists', therapistRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/profile', profileRoutes);



const PORT = process.env.PORT || 5000;
// Create HTTP server and attach Socket.io
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.FRONTEND_URL || 'http://localhost:3000', methods: ['GET', 'POST'] } });
app.set('io', io);
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
});
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
