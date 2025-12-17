import React from 'react';
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/mock';
import { Button } from './ui/button';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'github':
        return <Github size={20} />;
      case 'linkedin':
        return <Linkedin size={20} />;
      case 'mail':
        return <Mail size={20} />;
      default:
        return null;
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-start lg:items-center justify-center bg-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Greeting */}
          <div className="inline-block mt-12 sm:mt-16 lg:mt-0 mb-4 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium">
            Welcome to my portfolio
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-bold mt-4 sm:mt-6 mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {personalInfo.name}
          </h1>

          {/* Title */}
          <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-blue-500">
            {personalInfo.title}
          </h2>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-8">
            {personalInfo.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              onClick={() => scrollToSection('projects')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 rounded-full text-lg font-semibold transition-all transform hover:scale-105"
            >
              View My Work
            </Button>
            <Button
              onClick={() => window.open(personalInfo.resumeUrl, '_blank')}
              variant="outline"
              className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-8 py-6 rounded-full text-lg font-semibold transition-all transform hover:scale-105"
            >
              <Download className="mr-2" size={20} />
              Download Resume
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mb-12">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-blue-500 rounded-full transition-all transform hover:scale-110"
                aria-label={social.name}
              >
                {getIcon(social.icon)}
              </a>
            ))}
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={() => scrollToSection('about')}
            className="animate-bounce text-gray-400 hover:text-blue-500 transition-colors"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
