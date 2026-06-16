const express = require('express');
const { protect, allowRoles } = require('../middleware/auth');
const User = require('../models/User');
const Therapist = require('../models/Therapist');

const router = express.Router();

function buildTherapistProfile(user, therapist) {
  return {
    ...user.toObject(),

    therapistId: therapist._id,
    specialization: therapist.specialization,
    experience: therapist.experience,
    language: therapist.language,
    fees: therapist.fees,
    bio: therapist.bio,
    verified: therapist.verified,
    ratings: therapist.ratings,

    role: user.role || therapist.role || null,
    avatar: user.avatar || therapist.avatar || null,
    profileImage: user.profileImage || therapist.profileImage || null,
  };
}

async function getFullProfile(userId) {
  const user = await User.findById(userId).select('-password');

  if (!user) return null;

  if (user.role === 'therapist') {
    const therapist = await Therapist.findOne({ userId: user._id });

    if (therapist) {
      return buildTherapistProfile(user, therapist);
    }
  }

  return user;
}

// Current logged-in user profile
router.get('/', protect, async (req, res) => {
  try {
    const profile = await getFullProfile(req.user._id);

    if (!profile) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({ profile });
  } catch (err) {
    console.error('Profile error:', err);
    return res.status(500).json({ message: err.message });
  }
});

// Patient views therapist profile
router.get('/therapist/:id', protect, allowRoles('patient'), async (req, res) => {
  try {
    const therapist = await Therapist.findById(req.params.id);

    if (!therapist) {
      return res.status(404).json({ message: 'Therapist not found' });
    }

    const profile = await getFullProfile(therapist.userId);

    if (!profile) {
      return res.status(404).json({ message: 'Therapist user not found' });
    }

    return res.json({ profile });
  } catch (err) {
    console.error('Therapist profile error:', err);
    return res.status(500).json({ message: err.message });
  }
});

// Admin views any user profile
router.get('/admin/:id', protect, allowRoles('admin'), async (req, res) => {
  try {
    const profile = await getFullProfile(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({ profile });
  } catch (err) {
    console.error('Admin profile error:', err);
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;