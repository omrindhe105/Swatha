const bcrypt = require('bcryptjs');
require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Therapist = require('./models/Therapist');

async function seed() {
  await connectDB();
  await User.deleteMany({});
  await Therapist.deleteMany({});

  const pass = await bcrypt.hash('123456', 10);
  const admin = await User.create({ name: 'Swastha Admin', email: 'admin@gmail.com', password: pass, role: 'admin' });
  const patient = await User.create({ name: 'Demo Patient', email: 'patient@swastha.com', password: pass, role: 'patient' });
  const tUser = await User.create({ name: 'Dr. Asha Mehta', email: 'therapist@swastha.com', password: pass, role: 'therapist' });
  await Therapist.create({
    userId: tUser._id,
    specialization: 'Anxiety & Stress Management',
    experience: '5 years',
    language: 'English, Hindi, Marathi',
    fees: 599,
    bio: 'Supportive therapist focused on anxiety, stress, confidence and emotional balance.',
    verified: false
  });

  console.log('Seed complete');
  console.log('Admin: admin@swastha.com / 123456');
  console.log('Patient: patient@swastha.com / 123456');
  console.log('Therapist: therapist@swastha.com / 123456');
  process.exit(0);
}

seed();
