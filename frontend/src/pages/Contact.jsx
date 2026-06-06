// src/pages/Contact.jsx
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">Contact Us</h1>
      <p className="text-xl text-center text-gray-600 mb-12">
        Get in touch with us. We'd love to hear from you!
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Contact Information</h2>
          
          <div className="space-y-4">
            <div>
              <p className="font-semibold text-gray-800">📍 Address:</p>
              <p className="text-gray-600">123 Business Street<br/>Tech City, TC 12345</p>
            </div>
            
            <div>
              <p className="font-semibold text-gray-800">📧 Email:</p>
              <p className="text-gray-600">info@example.com</p>
            </div>
            
            <div>
              <p className="font-semibold text-gray-800">📱 Phone:</p>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>
            
            <div>
              <p className="font-semibold text-gray-800">⏰ Hours:</p>
              <p className="text-gray-600">Mon-Fri: 9am - 6pm<br/>Sat: 10am - 2pm</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8">
            <h3 className="font-semibold text-gray-800 mb-3">Follow Us</h3>
            <div className="flex space-x-4 text-3xl">
              <span className="cursor-pointer hover:scale-110 transition-transform">📘</span>
              <span className="cursor-pointer hover:scale-110 transition-transform">🐦</span>
              <span className="cursor-pointer hover:scale-110 transition-transform">📸</span>
              <span className="cursor-pointer hover:scale-110 transition-transform">💼</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Send us a message</h2>
          
          {submitted && (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-6">
              ✓ Thank you! We'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;