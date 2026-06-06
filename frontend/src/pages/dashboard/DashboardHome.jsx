import React from 'react';
import { FiUsers, FiFolder, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';

const DashboardHome = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Users</p>
              <p className="text-2xl font-bold text-gray-800 mt-2">1,234</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-full text-white">
              <FiUsers size={24} />
            </div>
          </div>
        </div>
        {/* Add more stat cards */}
      </div>
    </div>
  );
};

export default DashboardHome;