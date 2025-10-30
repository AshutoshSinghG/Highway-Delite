// Promo codes database
const promoCodes = {
  'SAVE10': { discount: 10, valid: true },
  'DISCOUNT20': { discount: 20, valid: true },
  'WELCOME50': { discount: 50, valid: true },
  'SUMMER15': { discount: 15, valid: true }
};

const validatePromoCode = (code) => {
  const upperCode = code.toUpperCase();
  if (promoCodes[upperCode]) {
    return {
      valid: promoCodes[upperCode].valid,
      discount: promoCodes[upperCode].discount
    };
  }
  return {
    valid: false,
    discount: 0
  };
};

const calculateDiscount = (totalAmount, promoCode) => {
  const result = validatePromoCode(promoCode);
  if (result.valid) {
    const discount = (totalAmount * result.discount) / 100;
    return {
      discount,
      finalAmount: totalAmount - discount,
      discountPercentage: result.discount
    };
  }
  return {
    discount: 0,
    finalAmount: totalAmount,
    discountPercentage: 0
  };
};

module.exports = {
  validatePromoCode,
  calculateDiscount
};

