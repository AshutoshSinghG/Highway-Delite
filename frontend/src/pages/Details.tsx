import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Experience, Slot } from '../types';
import { getExperienceById } from '../services/experienceService';

const Details = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExperience = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getExperienceById(id);
        setExperience(data);
        
        // Get unique dates from slots
        const dates = Array.from(new Set(data.slots?.map(slot => slot.date) || []));
        if (dates.length > 0) {
          setSelectedDate(dates[0]);
        }
        
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch experience details');
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, [id]);

  const getAvailableDates = (): string[] => {
    if (!experience?.slots) return [];
    return Array.from(new Set(experience.slots.map(slot => slot.date)));
  };

  const getSlotsForDate = (date: string): Slot[] => {
    if (!experience?.slots) return [];
    return experience.slots.filter(slot => slot.date === date && !slot.booked);
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  const handleConfirmBooking = () => {
    if (selectedSlot && experience) {
      navigate(`/checkout/${experience._id}`, {
        state: {
          experience,
          slot: selectedSlot
        }
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading experience details...</div>
      </div>
    );
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600 text-xl">{error || 'Experience not found'}</div>
      </div>
    );
  }

  const availableDates = getAvailableDates();
  const slotsForDate = getSlotsForDate(selectedDate);
  const taxAmount = (experience.price * 5.9) / 100;
  const subtotal = experience.price;
  const total = subtotal + taxAmount - selectedSlot ? 0 : 0; // Placeholder for discount

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Navigation */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <span className="mr-2">←</span>
        <span>Details</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Experience Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Experience Image */}
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src={experience.image}
              alt={experience.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900">{experience.title}</h1>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">{experience.description}</p>

          {/* Choose Date */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Choose date</h2>
            <div className="flex flex-wrap gap-3">
              {availableDates.map((date) => (
                <button
                  key={date}
                  onClick={() => handleDateClick(date)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    selectedDate === date
                      ? 'bg-primary text-gray-900'
                      : 'bg-white border border-gray-300 text-gray-700 hover:border-primary'
                  }`}
                >
                  {formatDate(date)}
                </button>
              ))}
            </div>
          </div>

          {/* Choose Time */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Choose time</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {slotsForDate.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSlot(slot)}
                  className={`relative px-4 py-3 rounded-lg font-medium transition-colors ${
                    selectedSlot === slot
                      ? 'bg-primary text-gray-900'
                      : 'bg-white border border-gray-300 text-gray-700 hover:border-primary'
                  }`}
                >
                  {slot.time}
                  {slot.capacity > 0 && (
                    <span className="block text-xs text-orange-500 mt-1">
                      {slot.capacity} left
                    </span>
                  )}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500">All times are in IST (GMT +5:30)</p>
          </div>

          {/* About */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">About</h2>
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-700">
                Scenic routes, trained guides, and safety briefing. Minimum age 10.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-100 p-6 rounded-lg sticky top-4">
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Total</span>
                <span className="font-bold">₹{Math.round(experience.price + taxAmount)}</span>
              </div>
            </div>
            <button
              onClick={handleConfirmBooking}
              disabled={!selectedSlot}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                selectedSlot
                  ? 'bg-primary hover:bg-primary-dark text-gray-900 cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;

