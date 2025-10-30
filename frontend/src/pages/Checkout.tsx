import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Experience, Slot } from '../types';
import { createBooking } from '../services/bookingService';
import { validatePromoCode } from '../services/promoService';

const Checkout = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { experience, slot } = location.state as { experience: Experience; slot: Slot } || {};
  
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    promoCode: ''
  });
  
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!experience || !slot) {
      navigate('/');
    }
  }, [experience, slot, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleApplyPromo = async () => {
    if (!formData.promoCode) return;

    try {
      setLoading(true);
      setPromoError('');
      const result = await validatePromoCode(formData.promoCode);
      
      if (result.valid) {
        setPromoDiscount(result.discount);
      } else {
        setPromoError('Invalid promo code');
        setPromoDiscount(0);
      }
    } catch (error) {
      setPromoError('Error validating promo code');
      setPromoDiscount(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.userName || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    
    try {
      const slotDateTime = new Date(`${slot.date}T${slot.time}`);
      
      const bookingData = {
        experienceId: experience._id,
        userName: formData.userName,
        email: formData.email,
        slot: slotDateTime.toISOString(),
        promoCode: formData.promoCode || undefined
      };

      const result = await createBooking(bookingData);
      
      navigate('/result', {
        state: {
          booking: result,
          experience,
          success: true
        }
      });
    } catch (error) {
      navigate('/result', {
        state: {
          success: false,
          error: error instanceof Error ? error.message : 'Booking failed'
        }
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!experience || !slot) {
    return null;
  }

  const taxPercentage = 5.9;
  const taxAmount = (experience.price * taxPercentage) / 100;
  const subtotal = experience.price;
  const discountAmount = (subtotal * promoDiscount) / 100;
  const total = subtotal + taxAmount - discountAmount;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Navigation */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <span className="mr-2">←</span>
        <span>Checkout</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Booking Form */}
        <div className="lg:col-span-2">
          <div className="bg-gray-100 p-8 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  id="userName"
                  name="userName"
                  value={formData.userName}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your email"
                  required
                  className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Promo Code */}
              <div>
                <label htmlFor="promoCode" className="block text-sm font-medium text-gray-700 mb-2">
                  Promo code
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    id="promoCode"
                    name="promoCode"
                    value={formData.promoCode}
                    onChange={handleInputChange}
                    placeholder="Enter promo code"
                    className="flex-1 px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={loading}
                    className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors disabled:opacity-50"
                  >
                    {loading ? '...' : 'Apply'}
                  </button>
                </div>
                {promoError && (
                  <p className="text-red-600 text-sm mt-2">{promoError}</p>
                )}
                {promoDiscount > 0 && (
                  <p className="text-green-600 text-sm mt-2">
                    {promoDiscount}% discount applied!
                  </p>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                  I agree to the terms and safety policy
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary-dark py-3 px-4 rounded-lg font-medium text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Processing...' : 'Pay and Confirm'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Booking Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Experience</span>
                <span className="font-medium">{experience.title}</span>
              </div>
              
              <div className="flex justify-between text-gray-700">
                <span>Date</span>
                <span className="font-medium">{new Date(slot.date).toLocaleDateString('en-GB')}</span>
              </div>
              
              <div className="flex justify-between text-gray-700">
                <span>Time</span>
                <span className="font-medium">{slot.time}</span>
              </div>
              
              <div className="flex justify-between text-gray-700">
                <span>Qty</span>
                <span className="font-medium">1</span>
              </div>

              <div className="border-t border-gray-300 pt-4">
                <div className="flex justify-between text-gray-700 mb-2">
                  <span>Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-green-600 mb-2">
                    <span>Discount</span>
                    <span className="font-medium">-₹{Math.round(discountAmount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-700 mb-2">
                  <span>Taxes</span>
                  <span className="font-medium">₹{Math.round(taxAmount)}</span>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-gray-900">₹{Math.round(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

