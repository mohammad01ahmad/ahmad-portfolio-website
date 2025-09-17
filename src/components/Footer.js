import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4">
            Ahmad
          </div>
          <p className="text-gray-400 mb-6">
            Building the future with data and intelligence
          </p>
          <div className="flex justify-center space-x-6">
            <a href="https://github.com/mohammad01ahmad" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/muhammad-ahmad-358b8a28a/" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              <Linkedin size={24} />
            </a>
            <a href="mohammad01ahmad@gmail.com" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              <Mail size={24} />
            </a>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8">
            <p className="text-gray-400">
              © 2025 Ahmad. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;