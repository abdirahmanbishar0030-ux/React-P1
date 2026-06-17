import React, { useState, useEffect } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import Topbar from '../../components/dashboard/Topbar';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [sessionTimeout, setSessionTimeout] = useState(null);
  const location = useLocation();

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load user data
  useEffect(() => {
    const loadUser = () => {
      const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
        } catch (error) {
          console.error('Error parsing user data:', error);
        }
      }
    };
    
    loadUser();
  }, []);

  // Track user activity
  useEffect(() => {
    const activities = ['click', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    
    const updateActivity = () => {
      setLastActivity(Date.now());
    };
    
    activities.forEach(activity => {
      document.addEventListener(activity, updateActivity);
    });
    
    return () => {
      activities.forEach(activity => {
        document.removeEventListener(activity, updateActivity);
      });
    };
  }, []);

  // Auto logout after inactivity
  useEffect(() => {
    const timeoutDuration = 30 * 60 * 1000; // 30 minutes
    
    const checkInactivity = () => {
      const now = Date.now();
      if (now - lastActivity > timeoutDuration) {
        // Auto logout
        localStorage.removeItem('user');
        sessionStorage.removeItem('user');
        window.location.href = '/signin';
      }
    };
    
    const interval = setInterval(checkInactivity, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, [lastActivity]);

  // Get breadcrumb items from current path
  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(path => path);
    const breadcrumbs = [];
    
    let currentPath = '';
    paths.forEach((path, index) => {
      currentPath += `/${path}`;
      const label = path.charAt(0).toUpperCase() + path.slice(1);
      breadcrumbs.push({
        label,
        path: currentPath,
        isLast: index === paths.length - 1
      });
    });
    
    return breadcrumbs;
  };

  // Handle sidebar toggle with mobile support
  const handleSidebarToggle = () => {
    if (isMobile) {
      setMobileMenuOpen(!mobileMenuOpen);
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  // Close mobile menu when route changes
  useEffect(() => {
    if (isMobile) {
      setMobileMenuOpen(false);
    }
  }, [location, isMobile]);

  // Protect dashboard - redirect if not logged in
  const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
  if (!userData) {
    return <Navigate to="/signin" replace />;
  }

  const currentUser = JSON.parse(userData);
  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar Overlay for Mobile */}
      {isMobile && mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full z-50 transition-all duration-300 transform
        ${isMobile ? (
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        ) : (
          sidebarOpen ? 'translate-x-0' : '-translate-x-0'
        )}
      `}>
        <Sidebar 
          isOpen={isMobile ? mobileMenuOpen : sidebarOpen} 
          toggleSidebar={handleSidebarToggle} 
          user={currentUser}
          isMobile={isMobile}
        />
      </div>
      
      {/* Topbar */}
      <Topbar 
        toggleSidebar={handleSidebarToggle} 
        user={currentUser}
        isMobile={isMobile}
        sidebarOpen={isMobile ? mobileMenuOpen : sidebarOpen}
      />
      
      {/* Main Content */}
      <main className={`
        transition-all duration-300 mt-16 p-4 md:p-6
        ${!isMobile && (sidebarOpen ? 'md:ml-64' : 'md:ml-20')}
      `}>
        {/* Breadcrumb Navigation */}
        {breadcrumbs.length > 0 && (
          <div className="mb-4 flex items-center space-x-2 text-sm text-gray-600">
            <a href="/dashboard" className="hover:text-blue-600 transition">
              Home
            </a>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <span>/</span>
                {crumb.isLast ? (
                  <span className="text-gray-900 font-medium">{crumb.label}</span>
                ) : (
                  <a href={crumb.path} className="hover:text-blue-600 transition">
                    {crumb.label}
                  </a>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
        
        {/* Page Content */}
        <Outlet />
        
        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>© 2024 Your Company. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="/privacy" className="hover:text-gray-700 transition">Privacy Policy</a>
            <a href="/terms" className="hover:text-gray-700 transition">Terms of Service</a>
            <a href="/help" className="hover:text-gray-700 transition">Help Center</a>
          </div>
        </footer>
      </main>
      
      {/* Session Timeout Warning Modal */}
      {sessionTimeout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Session Timeout Warning</h3>
            <p className="text-gray-600 mb-4">
              Your session will expire in {Math.ceil((30 * 60 * 1000 - (Date.now() - lastActivity)) / 60000)} minutes due to inactivity.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setSessionTimeout(null);
                  setLastActivity(Date.now());
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Stay Logged In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;