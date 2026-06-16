const Joi = require('joi');

// Validation for user registration
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('patient', 'therapist', 'admin').optional(),
  age: Joi.number().optional(),
  specialization: Joi.string().optional(),
  experience: Joi.string().optional(),
  language: Joi.string().optional(),
  fees: Joi.number().optional(),
  profileImage: Joi.string().optional(),
});

// Validation for login
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

module.exports = { registerSchema, loginSchema };
