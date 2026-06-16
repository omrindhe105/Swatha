const express = require('express');
const Therapist = require('../models/Therapist');
const { protect, allowRoles } = require('../middleware/auth');
const router = express.Router();
router.get('/', protect, allowRoles('patient'), async (req, res) => {
  const therapists = await Therapist.find({ verified: true }).populate('userId', 'name email');
  res.json(therapists);
});

router.get('/all', protect, allowRoles('admin'), async (req, res) => {
  const therapists = await Therapist.find().populate('userId', 'name email role');
  res.json(therapists);
});

router.post('/rate/:id', protect, allowRoles('patient'), async (req, res) => {
  const { rating, comment } = req.body;
  const therapist = await Therapist.findById(req.params.id);
  if (!therapist) return res.status(404).json({ message: 'Therapist not found' });
  therapist.ratings.push({ userId: req.user._id, rating, comment });
  await therapist.save();
  res.json({ message: 'Rating submitted' });
});
module.exports = router;
