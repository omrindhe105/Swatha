const express = require('express');
const Message = require('../models/Message');
const Appointment = require('../models/Appointment');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/:appointmentId', protect, async (req, res) => {
  const appointment = await Appointment.findById(req.params.appointmentId);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
  const messages = await Message.find({ appointmentId: req.params.appointmentId })
    .populate('senderId', 'name role')
    .sort({ createdAt: 1 });
  res.json(messages);
});

router.post('/:appointmentId', protect, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: 'Message text required' });
  const appointment = await Appointment.findById(req.params.appointmentId);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
  const message = await Message.create({ appointmentId: req.params.appointmentId, senderId: req.user._id, text });
  const populated = await message.populate('senderId', 'name role');
  res.status(201).json(populated);
});

module.exports = router;
