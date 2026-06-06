// src/pages/Services.jsx
import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies.',
      price: 'Starting at $999',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance']
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      description: 'iOS and Android applications with native performance.',
      price: 'Starting at $1499',
      features: ['Cross Platform', 'Push Notifications', 'Offline Support']
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services.',
      price: 'Custom pricing',
      features: ['24/7 Monitoring', 'Auto-scaling', 'Data Backup']
    },
    {
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Enterprise-grade security solutions and compliance.',
      price: 'Starting at $799',
      features: ['Threat Detection', 'Security Audit', 'Compliance']
    },
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Leverage AI to automate processes and gain insights.',
      price: 'Starting at $1999',
      features: ['Custom Models', 'Data Analysis', 'Predictive Analytics']
    },
    {
      icon: '📈',
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies to grow your business.',
      price: 'Starting at $599/mo',
      features: ['SEO', 'Social Media', 'Email Campaigns']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">Our Services</h1>
      <p className="text-xl text-center text-gray-600 mb-12">
        Comprehensive solutions tailored to your needs
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="p-6">
              <div className="text-6xl text-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 text-center mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center mb-4">
                {service.description}
              </p>
              <ul className="mb-4 space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-600 text-sm">
                    ✓ {feature}
                  </li>
                ))}
              </ul>
              <p className="text-center font-bold text-blue-600 text-lg mt-4">
                {service.price}
              </p>
              <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;