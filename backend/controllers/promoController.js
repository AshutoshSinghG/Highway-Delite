const { validatePromoCode } = require('../utils/promoCodes');

// POST /api/v1/promo/validate
exports.validatePromoCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Promo code is required'
      });
    }

    const result = validatePromoCode(code);

    res.status(200).json({
      success: true,
      valid: result.valid,
      discount: result.discount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error validating promo code',
      error: error.message
    });
  }
};

