import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiUser, 
  FiSettings, 
  FiLogOut, 
  FiBarChart2, 
  FiMail,
  FiFolder,
  FiMenu
} from 'react-icons/fi';

const Sidebar = ({ isOpen, toggleSidebar, user }) => {
  const handleLogout = () => {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <>
      {/* Mobile sidebar backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white z-30 transition-all duration-300 ${isOpen ? 'w-64' : 'w-0 md:w-20'} overflow-hidden`}>
        <div className="p-4">
          {/* Logo and Toggle Button */}
          <div className="flex items-center justify-between mb-8 mt-2">
            <div className="flex items-center space-x-2">
              {isOpen && (
                <span className="text-xl font-bold">Dashboard</span>
              )}
              {!isOpen && (
                <span className="text-xl font-bold mx-auto">D</span>
              )}
            </div>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors hidden md:block"
            >
              <FiMenu size={20} />
            </button>
          </div>

          {/* User Info - Only show when sidebar is open */}
          {isOpen && user && (
            <div className="mb-8 p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <FiUser size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm truncate">{user.name}</p>
                  <p className="text-xs text-gray-300 truncate">{user.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-2">
            <NavLink 
              to="/dashboard"
              end
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <FiHome size={20} />
              {isOpen && <span>Dashboard</span>}
            </NavLink>

            <NavLink 
              to="/dashboard/profile"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <FiUser size={20} />
              {isOpen && <span>Profile</span>}
            </NavLink>

            <NavLink 
              to="/dashboard/projects"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <FiFolder size={20} />
              {isOpen && <span>Projects</span>}
            </NavLink>

            <NavLink 
              to="/dashboard/analytics"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <FiBarChart2 size={20} />
              {isOpen && <span>Analytics</span>}
            </NavLink>

            <NavLink 
              to="/dashboard/messages"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <FiMail size={20} />
              {isOpen && <span>Messages</span>}
            </NavLink>

            <NavLink 
              to="/dashboard/settings"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <FiSettings size={20} />
              {isOpen && <span>Settings</span>}
            </NavLink>

            <div className="pt-4 mt-4 border-t border-gray-700">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-red-600 text-gray-300 hover:text-white"
              >
                <FiLogOut size={20} />
                {isOpen && <span>Logout</span>}
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;