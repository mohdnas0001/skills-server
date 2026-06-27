const { body } = require('express-validator');
const validate = require('../middleware/validateMiddleware');

const createBookingValidator = [
  body('skill')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Skill must be a valid numeric ID'),
  body('skillId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Skill must be a valid numeric ID'),
  body('skill')
    .if(body('skillId').not().exists())
    .notEmpty()
    .withMessage('Skill ID is required')
    .isInt({ min: 1 })
    .withMessage('Skill must be a valid numeric ID'),
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 date'),
  body('message')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Message cannot exceed 500 characters'),
  validate,
];

module.exports = { createBookingValidator };
