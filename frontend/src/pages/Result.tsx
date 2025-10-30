import { useNavigate, useLocation } from 'react-router-dom';
import { Booking, Experience } from '../types';

const Result = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const { booking, experience, success, error } = location.state as {
    booking?: Booking;
    experience?: Experience;
    success: boolean;
    error?: string;
  };

  if (success && booking) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed</h1>

          {/* Booking Reference */}
          <div className="text-gray-600 mb-8">
            <p className="text-lg">Ref ID: {booking.bookingReference}</p>
          </div>

          {/* Back to Home Button */}
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium text-gray-900 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        {/* Error Icon */}
        <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        {/* Error Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Booking Failed</h1>

        <p className="text-gray-600 mb-8">{error || 'An error occurred while processing your booking'}</p>

        {/* Back to Home Button */}
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium text-gray-900 transition-colors"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Result;

