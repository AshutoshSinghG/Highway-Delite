const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { createBooking } = require('../controllers/bookingController');

const validateBooking = [
  body('experienceId').notEmpty().withMessage('Experience ID is required'),
  body('userName').trim().notEmpty().withMessage('User name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('slot').notEmpty().withMessage('Slot is required')
];

router.post('/', validateBooking, async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
}, createBooking);

module.exports = router;

