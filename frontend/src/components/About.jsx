import React from 'react';
import { Code, Rocket, Lightbulb, Download } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { Button } from './ui/button';
import { Card } from './ui/card';

const About = () => {
  const highlights = [
    {
      icon: <Code size={32} />,
      title: "Full-Stack Development",
      description: "Proficient in both frontend and backend technologies, building end-to-end web applications."
    },
    {
      icon: <Rocket size={32} />,
      title: "Modern Tech Stack",
      description: "Experienced with React, Node.js, MongoDB, and modern development tools and frameworks."
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Continuous Learning",
      description: "Constantly evolving and learning new technologies to stay current in the ever-changing tech landscape."
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Bio */}
          <div>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              {personalInfo.bio}
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <span className="text-blue-500 font-semibold mr-3">Location:</span>
                <span className="text-gray-300">{personalInfo.location}</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-500 font-semibold mr-3">Email:</span>
                <a href={`mailto:${personalInfo.email}`} className="text-gray-300 hover:text-blue-500 transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center">
                <span className="text-blue-500 font-semibold mr-3">Phone:</span>
                <a href={`tel:${personalInfo.phone}`} className="text-gray-300 hover:text-blue-500 transition-colors">
                  {personalInfo.phone}
                </a>
              </div>
            </div>
            <Button
              onClick={() => window.open(personalInfo.resumeUrl, '_blank')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-6 rounded-full font-semibold transition-all transform hover:scale-105"
            >
              <Download className="mr-2" size={20} />
              Download Resume
            </Button>
          </div>

          {/* Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all duration-300 p-6">
                <div className="flex items-start space-x-4">
                  <div className="text-blue-500 flex-shrink-0">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{highlight.title}</h3>
                    <p className="text-gray-400">{highlight.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
