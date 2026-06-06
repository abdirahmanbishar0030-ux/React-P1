// src/pages/About.jsx
import React from 'react';

const About = () => {
  const team = [
    { name: 'Sarah Johnson', role: 'CEO & Founder', icon: '👩‍💻', color: 'bg-pink-100' },
    { name: 'Mike Chen', role: 'Technical Lead', icon: '👨‍🔧', color: 'bg-blue-100' },
    { name: 'Emma Davis', role: 'Design Director', icon: '👩‍🎨', color: 'bg-purple-100' },
    { name: 'James Wilson', role: 'Operations', icon: '👨‍💼', color: 'bg-green-100' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">About Us</h1>
      
      {/* Our Story */}
      <div className="bg-white rounded-xl p-8 shadow-md mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">📖 Our Story</h2>
        <p className="text-gray-600 leading-relaxed">
          Founded in 2020, we started with a simple mission: to provide high-quality 
          solutions that make a difference. What began as a small team of passionate 
          developers has grown into a company trusted by thousands of customers worldwide.
          Today, we serve clients across 20+ countries and continue to innovate in the tech space.
        </p>
      </div>

      {/* Mission */}
      <div className="bg-white rounded-xl p-8 shadow-md mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">🎯 Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          To empower businesses and individuals with innovative technology solutions 
          that drive growth, efficiency, and success in the digital age.
        </p>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl p-8 shadow-md mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">🏆 Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">⭐</span>
            <span>Best Tech Startup 2022</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">⭐</span>
            <span>500+ Happy Clients</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">⭐</span>
            <span>98% Customer Satisfaction</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">⭐</span>
            <span>50+ Industry Awards</span>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white rounded-xl p-8 shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">👥 Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className={`${member.color} rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4`}>
                <span className="text-4xl">{member.icon}</span>
              </div>
              <h4 className="font-semibold text-gray-800">{member.name}</h4>
              <p className="text-gray-600 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;