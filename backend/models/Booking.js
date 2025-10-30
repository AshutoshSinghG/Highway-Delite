const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  experienceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Experience',
    required: true
  },
  userName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  slot: {
    type: String,
    required: true
  },
  promoCode: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['confirmed', 'failed'],
    default: 'confirmed'
  },
  bookingReference: {
    type: String,
    unique: true
  },
  totalAmount: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Generate unique booking reference before saving
bookingSchema.pre('save', async function(next) {
  if (!this.bookingReference) {
    const randomChars = Math.random().toString(36).substring(2, 7).toUpperCase();
    const timestamp = Date.now().toString().slice(-6);
    this.bookingReference = `${randomChars}${timestamp}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);

