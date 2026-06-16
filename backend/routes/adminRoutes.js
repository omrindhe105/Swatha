const express = require('express');
const Therapist = require('../models/Therapist');
const { protect, allowRoles } = require('../middleware/auth');
const router = express.Router();

router.get('/therapists', protect, allowRoles('admin'), async (req, res) => {
  const therapists = await Therapist.find().populate('userId', 'name email');
  res.json(therapists);
});

router.patch('/therapists/:id/verify', protect, allowRoles('admin'), async (req, res) => {
  const therapist = await Therapist.findByIdAndUpdate(req.params.id, { verified: true }, { new: true }).populate('userId', 'name email');
  if (!therapist) return res.status(404).json({ message: 'Therapist not found' });
  res.json(therapist);
});

module.exports = router;
