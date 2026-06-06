import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminTopbar from '../../components/admin/AdminTopbar';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole');
    
    if (!userData || userRole !== 'admin') {
      return;
    }
    setAdmin(JSON.parse(userData));
  }, []);

  // Check if user is authenticated and is admin
  const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
  const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole');
  
  if (!userData) {
    return <Navigate to="/signin" replace />;
  }
  
  if (userRole !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  const currentAdmin = JSON.parse(userData);

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminSidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        admin={currentAdmin}
      />
      <AdminTopbar 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        admin={currentAdmin}
      />
      <main className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'} mt-16 p-6`}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;