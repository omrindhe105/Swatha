/**
 * Joi validation schema for creating an appointment.
 * Ensures the client supplies a valid therapist ID, date and time.
 */

const Joi = require('joi');

const appointmentSchema = Joi.object({
  therapistId: Joi.string().hex().length(24).required(), // Mongo ObjectId format
  date: Joi.date().iso().required(), // ISO‑8601 date string
  time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/) // HH:MM (24‑hour)
    .required()
});

module.exports = { appointmentSchema };
