import React from 'react';
import { Github, ExternalLink, ChevronRight } from 'lucide-react';
import { projects } from '../data/mock';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Projects = () => {
  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-500"></div>
          <p className="text-gray-400 mt-4 text-lg">Some of my recent work and personal projects</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-all duration-300 overflow-hidden group">
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-3">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="bg-gray-800 text-gray-400">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Key Features */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-300 mb-2">Key Features:</p>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-400">
                        <ChevronRight size={16} className="mr-1 mt-0.5 text-blue-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-gray-800">
                  <Button
                    onClick={() => window.open(project.github, '_blank')}
                    variant="outline"
                    className="flex-1 border-blue-500/30 hover:border-blue-500 hover:bg-blue-500/10 text-blue-400"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </Button>
                  {project.demo && (
                    <Button
                      onClick={() => window.open(project.demo, '_blank')}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Demo
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
