import React from 'react';

const Navbar = () => {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-purple-100">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
            Muhammad Ahmad
          </div>
          <div className="hidden md:flex space-x-8">
            {['Home', 'Projects', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', ''))}
                className="text-gray-600 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button className="text-gray-600">☰</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;