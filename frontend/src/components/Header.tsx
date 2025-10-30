import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-15 h-15 relative">
              <img width="100" height="100" src="./src/public/logo.png" alt="logo" />
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search experiences"
              className="px-4 py-2 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
            />
            <button className="px-6 py-2 bg-primary hover:bg-primary-dark rounded-lg font-medium transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

