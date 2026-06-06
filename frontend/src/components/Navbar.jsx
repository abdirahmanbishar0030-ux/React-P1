import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for user in localStorage or sessionStorage
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex space-x-4">
            <NavLink
              to="/"
              className="px-6 py-2 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-600"
              activeClassName="bg-blue-600 transform scale-105"
            >
              🏠 Home
            </NavLink>
            
            <NavLink
              to="/about"
              className="px-6 py-2 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-600"
              activeClassName="bg-blue-600 transform scale-105"
            >
              ℹ️ About
            </NavLink>
            
            <NavLink
              to="/services"
              className="px-6 py-2 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-600"
              activeClassName="bg-blue-600 transform scale-105"
            >
              ⚙️ Services
            </NavLink>
            
            <NavLink
              to="/contact"
              className="px-6 py-2 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-600"
              activeClassName="bg-blue-600 transform scale-105"
            >
              📞 Contact
            </NavLink>
          </div>

          <div className="flex space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-white font-medium">
                  👋 {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <NavLink
                  to="/signin"
                  className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300"
                  activeClassName="bg-blue-700"
                >
                  Sign In
                </NavLink>
                <NavLink
                  to="/signup"
                  className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-300"
                  activeClassName="bg-green-700"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;