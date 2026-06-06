import React, { useState } from 'react';
import { FiMenu, FiBell, FiSearch, FiShield, FiChevronDown } from 'react-icons/fi';

const AdminTopbar = ({ toggleSidebar, admin }) => {
  const [showAdminMenu, setShowAdminMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="bg-white shadow-md fixed top-0 right-0 left-0 z-10">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left section - Menu button */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <FiMenu size={24} />
          </button>
          
          {/* Search bar - Desktop */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search users, orders..."
              className="bg-transparent outline-none ml-2 w-64"
            />
          </div>
        </div>

        {/* Right section - Notifications and Admin Menu */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
            >
              <FiBell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Notifications dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-20">
                <div className="p-3 border-b">
                  <h3 className="font-semibold">Admin Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <div className="p-3 hover:bg-gray-50 cursor-pointer">
                    <p className="text-sm">New user registered</p>
                    <p className="text-xs text-gray-500 mt-1">5 minutes ago</p>
                  </div>
                  <div className="p-3 hover:bg-gray-50 cursor-pointer">
                    <p className="text-sm">System update available</p>
                    <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Admin menu */}
          <div className="relative">
            <button
              onClick={() => setShowAdminMenu(!showAdminMenu)}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                <FiShield size={16} />
              </div>
              <span className="hidden md:inline text-sm font-medium text-gray-700">
                {admin?.name?.split(' ')[0] || 'Admin'}
              </span>
              <FiChevronDown size={16} className="text-gray-500" />
            </button>

            {/* Admin dropdown menu */}
            {showAdminMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-20">
                <div className="p-3 border-b">
                  <p className="text-sm font-semibold text-gray-800">{admin?.name}</p>
                  <p className="text-xs text-gray-500">{admin?.email}</p>
                  <p className="text-xs text-purple-600 mt-1">Administrator</p>
                </div>
                <div className="py-2">
                  <a href="/admin/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    Admin Settings
                  </a>
                  <hr className="my-1" />
                  <button 
                    onClick={() => {
                      localStorage.removeItem('user');
                      localStorage.removeItem('userRole');
                      sessionStorage.removeItem('user');
                      sessionStorage.removeItem('userRole');
                      window.location.href = '/';
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search bar - Mobile */}
      <div className="md:hidden px-4 pb-3">
        <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
          <FiSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 flex-1"
          />
        </div>
      </div>
    </div>
  );
};

export default AdminTopbar;