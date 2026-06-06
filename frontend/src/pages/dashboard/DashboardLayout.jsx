import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import Topbar from '../../components/dashboard/Topbar';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
  }, []);

  // Protect dashboard - redirect if not logged in
  const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
  if (!userData) return <Navigate to="/signin" replace />;

  const currentUser = JSON.parse(userData);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} user={currentUser} />
      <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} user={currentUser} />
      <main className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'} mt-16 p-6`}>
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;