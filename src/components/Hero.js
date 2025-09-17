import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';

const Hero = () => {
  const roles = ['Data Engineer', 'Data Scientist', 'AI/ML Engineer'];
  const displayText = useTypingEffect(roles);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800">
                Hi, I'm <span className="bg-gradient-to-r from-purple-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">Ahmad</span>
              </h1>
              <div className="text-2xl md:text-3xl text-gray-600">
                Aspiring <span className="font-semibold text-purple-600 min-h-[1.2em] inline-block">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </span>
              </div>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Passionate about turning data into actionable insights and building intelligent systems. 
              I love working with cutting-edge technologies to solve complex problems and create meaningful impact.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-8 py-3 rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium"
              >
                View My Work
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300 font-medium"
              >
                Get In Touch
              </button>
            </div>
            <div className="flex space-x-6 pt-4">
              <a href="https://github.com/mohammad01ahmad" className="text-gray-400 hover:text-purple-600 transition-colors duration-300">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/muhammad-ahmad-358b8a28a/" className="text-gray-400 hover:text-purple-600 transition-colors duration-300">
                <Linkedin size={24} />
              </a>
              <a href="mohammad01ahmad@gmail.com" className="text-gray-400 hover:text-purple-600 transition-colors duration-300">
                <Mail size={24} />
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-96 h-96 bg-gradient-to-br from-purple-400 via-orange-400 to-yellow-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute inset-4 bg-gradient-to-br from-purple-600 via-orange-500 to-yellow-500 rounded-full opacity-30"></div>
              <div className="absolute inset-8 bg-white rounded-full shadow-2xl flex items-center justify-center">
                <img 
                  src="/pfp.jpg" 
                  alt="Ahmad's Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;