const Experience = require('../models/Experience');

// GET /api/v1/experiences
exports.getAllExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find({}).select('-slots -description');
    
    res.status(200).json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching experiences',
      error: error.message
    });
  }
};

// GET /api/v1/experiences/:id
exports.getExperienceById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const experience = await Experience.findById(id);
    
    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    // Filter out past slots and sold-out slots
    const now = new Date();
    const availableSlots = experience.slots.filter(slot => {
      const slotDateTime = new Date(`${slot.date}T${slot.time}`);
      return slotDateTime > now && !slot.booked && slot.capacity > 0;
    });

    const filteredExperience = {
      ...experience.toObject(),
      slots: availableSlots
    };

    res.status(200).json({
      success: true,
      data: filteredExperience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching experience',
      error: error.message
    });
  }
};

