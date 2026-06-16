const express = require('express');
const Appointment = require('../models/Appointment');
const Therapist = require('../models/Therapist');
const Message = require('../models/Message');
const { protect, allowRoles } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { appointmentSchema } = require('../validation/appointment');
const router = express.Router();

router.post('/', protect, allowRoles('patient'), validate(appointmentSchema), async (req, res) => {
  const { therapistId, date, time } = req.body;
  const therapist = await Therapist.findOne({ _id: therapistId, verified: true });
  if (!therapist) return res.status(404).json({ message: 'Verified therapist not found' });
  const appointment = await Appointment.create({ patientId: req.user._id, therapistId, date, time });
  res.status(201).json(appointment);
});

router.get('/my', protect, async (req, res) => {
  const filter = req.user.role === 'patient'
    ? { patientId: req.user._id }
    : req.user.role === 'therapist'
      ? {}
      : {};

  let appointments = await Appointment.find(filter)
    .populate('patientId', 'name email')
    .populate({ path: 'therapistId', populate: { path: 'userId', select: 'name email' } })
    .sort({ createdAt: -1 });

  if (req.user.role === 'therapist') {
    const profile = await Therapist.findOne({ userId: req.user._id });
    appointments = appointments.filter(a => String(a.therapistId?._id) === String(profile?._id));
  }

  res.json(appointments);
});

router.post('/:id/summary', protect, async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

  const messages = await Message.find({ appointmentId: appointment._id }).sort({ createdAt: 1 });
  const combined = messages.map(m => m.text).join(' ');

  const summary = combined.length
    ? `Session Summary: The discussion reflects emotional stress areas and the need for steady self-care. Suggested actions: practice 5-minute breathing twice daily, maintain a mood journal, reduce screen use before sleep, and follow up with the therapist in the next session. Key concern captured: ${combined.slice(0, 180)}${combined.length > 180 ? '...' : ''}`
    : 'No chat messages found yet. Start a conversation before generating summary.';

  appointment.summary = summary;
  appointment.status = 'completed';
  await appointment.save();
  res.json({ summary });
});

module.exports = router;
