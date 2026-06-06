// src/components/Footer.jsx (Advanced Version)
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin, 
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaArrowUp,
  FaHeart
} from 'react-icons/fa';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  // Show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  const services = [
    'Web Development',
    'Mobile Apps',
    'Cloud Solutions',
    'Cybersecurity',
    'AI & Machine Learning',
    'Digital Marketing'
  ];

  const contactInfo = [
    { icon: <FaMapMarkerAlt className="text-blue-400" />, text: '123 Business Street, Tech City, TC 12345' },
    { icon: <FaEnvelope className="text-blue-400" />, text: 'info@example.com' },
    { icon: <FaPhone className="text-blue-400" />, text: '+1 (555) 123-4567' },
    { icon: <FaClock className="text-blue-400" />, text: 'Mon-Fri: 9am - 6pm' }
  ];

  const socialIcons = [
    { icon: <FaFacebook />, link: 'https://facebook.com', color: 'hover:text-blue-600' },
    { icon: <FaTwitter />, link: 'https://twitter.com', color: 'hover:text-blue-400' },
    { icon: <FaInstagram />, link: 'https://instagram.com', color: 'hover:text-pink-600' },
    { icon: <FaLinkedin />, link: 'https://linkedin.com', color: 'hover:text-blue-700' },
    { icon: <FaGithub />, link: 'https://github.com', color: 'hover:text-gray-400' }
  ];

  return (
    <>
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 z-50 animate-bounce"
        >
          <FaArrowUp />
        </button>
      )}

      <footer className="bg-gray-900 text-white mt-16 relative">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                OurCompany
              </h3>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Providing innovative technology solutions to help businesses grow and succeed in the digital age.
              </p>
              <div className="flex space-x-4">
                {socialIcons.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className={`text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 text-xl`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className={`text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center space-x-2 ${
                        location.pathname === link.path ? 'text-blue-400' : ''
                      }`}
                    >
                      <span>→</span>
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white">Our Services</h3>
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      to="/services"
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center space-x-2"
                    >
                      <span>•</span>
                      <span>{service}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
              <ul className="space-y-3">
                {contactInfo.map((info, index) => (
                  <li key={index} className="flex items-start space-x-3 text-gray-400">
                    <span className="mt-1">{info.icon}</span>
                    <span>{info.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="border-t border-gray-800 mt-8 pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-semibold mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-gray-400">Get the latest updates and offers directly in your inbox.</p>
              </div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold"
                >
                  Subscribe
                </button>
              </form>
            </div>
            {subscribed && (
              <div className="mt-4 bg-green-600 text-white p-3 rounded-lg text-center">
                ✓ Successfully subscribed to our newsletter!
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              &copy; {currentYear} OurCompany. All rights reserved. | 
              <Link to="/privacy" className="hover:text-blue-400 ml-2">Privacy Policy</Link> | 
              <Link to="/terms" className="hover:text-blue-400 ml-2">Terms of Service</Link>
            </p>
            <p className="text-gray-500 text-sm mt-2 flex items-center justify-center space-x-1">
              <span>Made with</span>
              <FaHeart className="text-red-500 animate-pulse" />
              <span>by OurCompany Team</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;