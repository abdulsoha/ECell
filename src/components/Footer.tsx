import React from 'react';
import { Zap, Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    'About Us', 'Events', 'Programs', 'Mentorship', 'Incubation', 'Resources'
  ];

  const programs = [
    'Startup Weekend', 'Innovation Challenge', 'Entrepreneur Talks', 'Pitch Competition', 'Mentorship Program', 'Incubation Support'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">E-Cell IIT</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Fostering innovation and entrepreneurship at IIT. Join us in building 
              the next generation of successful startups and entrepreneurs.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: <Instagram className="w-5 h-5" />, color: 'hover:text-pink-400' },
                { icon: <Linkedin className="w-5 h-5" />, color: 'hover:text-blue-400' },
                { icon: <Twitter className="w-5 h-5" />, color: 'hover:text-blue-300' },
                { icon: <Youtube className="w-5 h-5" />, color: 'hover:text-red-400' }
              ].map((social, index) => (
                <button
                  key={index}
                  className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 transition-all duration-200 hover:bg-gray-700 ${social.color}`}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button className="text-gray-300 hover:text-orange-400 transition-colors text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs & Events */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Programs & Events</h3>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <button className="text-gray-300 hover:text-orange-400 transition-colors text-left">
                    {program}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-400" />
                <span className="text-gray-300">contact@ecelliitk.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-400" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-1" />
                <span className="text-gray-300">
                  IIT Campus, Main Building<br />
                  Room 205, Second Floor
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-400 mb-3">NEWSLETTER</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-orange-400 text-white"
                />
                <button className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 rounded-r-lg hover:from-orange-600 hover:to-orange-700 transition-colors">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 E-Cell IIT. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <button className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;