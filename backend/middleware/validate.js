const Joi = require('joi');

/**
 * Middleware to validate request body against a Joi schema.
 * If validation fails, responds with 400 and a descriptive error message.
 */
function validate(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      const details = error.details.map(d => d.message).join(', ');
      return res.status(400).json({ message: `Validation error: ${details}` });
    }
    req.body = value; // use sanitized values
    next();
  };
}

module.exports = validate;
