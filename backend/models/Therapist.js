const mongoose = require('mongoose');

const therapistSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: { type: String, default: 'Stress & Anxiety' },
  name: { type: String },
  email: { type: String },
  experience: { type: String, default: '1 year' },
  language: { type: String, default: 'English, Hindi' },
  fees: { type: Number, default: 499 },
  bio: { type: String, default: 'I help people build emotional balance with supportive counselling.' },
  profileImage: { type: String, default: '' },
  verified: { type: Boolean, default: false },
  ratings: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Therapist', therapistSchema);
