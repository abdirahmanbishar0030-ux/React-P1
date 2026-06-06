import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiSettings, 
  FiLogOut, 
  FiBarChart2, 
  FiShield,
  FiMenu,
  FiActivity,
  FiMail
} from 'react-icons/fi';

const AdminSidebar = ({ isOpen, toggleSidebar, admin }) => {
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('userRole');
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
      <div className={`fixed top-0 left-0 h-full bg-gradient-to-b from-purple-900 to-purple-800 text-white z-30 transition-all duration-300 ${isOpen ? 'w-64' : 'w-0 md:w-20'} overflow-hidden`}>
        <div className="p-4">
          {/* Logo and Toggle Button */}
          <div className="flex items-center justify-between mb-8 mt-2">
            <div className="flex items-center space-x-2">
              {isOpen && (
                <span className="text-xl font-bold">Admin Panel</span>
              )}
              {!isOpen && (
                <span className="text-xl font-bold mx-auto">A</span>
              )}
            </div>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-purple-700 transition-colors hidden md:block"
            >
              <FiMenu size={20} />
            </button>
          </div>

          {/* Admin Info - Only show when sidebar is open */}
          {isOpen && admin && (
            <div className="mb-8 p-3 bg-purple-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <FiShield size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm truncate">{admin.name}</p>
                  <p className="text-xs text-purple-200 truncate">Administrator</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-2">
            <NavLink 
              to="/admin"
              end
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-purple-600 text-white' : 'hover:bg-purple-700 text-purple-100'
              }`}
            >
              <FiHome size={20} />
              {isOpen && <span>Dashboard</span>}
            </NavLink>

            <NavLink 
              to="/admin/users"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-purple-600 text-white' : 'hover:bg-purple-700 text-purple-100'
              }`}
            >
              <FiUsers size={20} />
              {isOpen && <span>Manage Users</span>}
            </NavLink>

            <NavLink 
              to="/admin/messages"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-purple-600 text-white' : 'hover:bg-purple-700 text-purple-100'
              }`}
            >
              <FiMail size={20} />
              {isOpen && <span>Messages</span>}
            </NavLink>

            <NavLink 
              to="/admin/analytics"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-purple-600 text-white' : 'hover:bg-purple-700 text-purple-100'
              }`}
            >
              <FiBarChart2 size={20} />
              {isOpen && <span>Analytics</span>}
            </NavLink>

            <NavLink 
              to="/admin/activity"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-purple-600 text-white' : 'hover:bg-purple-700 text-purple-100'
              }`}
            >
              <FiActivity size={20} />
              {isOpen && <span>Activity Log</span>}
            </NavLink>

            <NavLink 
              to="/admin/settings"
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-purple-600 text-white' : 'hover:bg-purple-700 text-purple-100'
              }`}
            >
              <FiSettings size={20} />
              {isOpen && <span>Settings</span>}
            </NavLink>

            <div className="pt-4 mt-4 border-t border-purple-700">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-red-600 text-purple-100 hover:text-white"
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

export default AdminSidebar;