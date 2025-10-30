const Booking = require('../models/Booking');
const Experience = require('../models/Experience');
const { calculateDiscount } = require('../utils/promoCodes');

// POST /api/v1/bookings
exports.createBooking = async (req, res) => {
  try {
    const { experienceId, userName, email, slot, promoCode } = req.body;

    // Find the experience
    const experience = await Experience.findById(experienceId);
    
    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    // Validate slot availability
    const slotDateTime = new Date(slot);
    const selectedSlot = experience.slots.find(s => 
      s.date === slotDateTime.toISOString().split('T')[0] && 
      s.time === slotDateTime.toTimeString().split(' ')[0].slice(0, 5)
    );

    if (!selectedSlot) {
      return res.status(400).json({
        success: false,
        message: 'Selected slot not found'
      });
    }

    if (selectedSlot.booked || selectedSlot.capacity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Selected slot is sold out'
      });
    }

    // Check for duplicate booking
    const existingBooking = await Booking.findOne({
      experienceId,
      slot: slot,
      status: 'confirmed'
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'This slot is already booked'
      });
    }

    // Calculate pricing with promo code
    const taxPercentage = 5.9;
    const taxAmount = (experience.price * taxPercentage) / 100;
    const subtotal = experience.price;
    let totalAmount = subtotal + taxAmount;
    let discountAmount = 0;

    if (promoCode) {
      const discountResult = calculateDiscount(totalAmount, promoCode);
      discountAmount = discountResult.discount;
      totalAmount = discountResult.finalAmount;
    }

    // Create booking
    const booking = await Booking.create({
      experienceId,
      userName,
      email,
      slot,
      promoCode: promoCode || null,
      totalAmount: Math.round(totalAmount),
      discount: Math.round(discountAmount)
    });

    // Mark slot as booked
    selectedSlot.booked = true;
    selectedSlot.capacity -= 1;
    await experience.save();

    res.status(201).json({
      success: true,
      message: 'Booking confirmed',
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
};

