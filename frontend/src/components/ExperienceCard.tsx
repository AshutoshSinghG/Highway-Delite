import { Link } from 'react-router-dom';
import { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900">{experience.title}</h3>
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
            {experience.location}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          Curated small-group experience. Certified guide. Safety first with gear included.
        </p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-gray-600 text-sm">From </span>
            <span className="text-2xl font-bold text-gray-900">₹{experience.price}</span>
          </div>
          <Link
            to={`/details/${experience._id}`}
            className="bg-primary hover:bg-primary-dark px-6 py-2 rounded-lg text-white font-medium transition-colors duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;

