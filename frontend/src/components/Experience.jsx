import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experience, education, certifications } from '../data/mock';
import { Card } from './ui/card';

const Experience = () => {
  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience & Education</h2>
          <div className="w-20 h-1 bg-blue-500"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <Briefcase className="mr-3 text-blue-500" size={28} />
              Work Experience
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <Card key={exp.id} className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-all duration-300 p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{exp.title}</h4>
                  <p className="text-blue-500 font-semibold mb-3">{exp.company}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2" />
                      {exp.location}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start text-gray-300">
                        <span className="text-blue-500 mr-2 flex-shrink-0">•</span>
                        <span className="text-sm">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <svg className="mr-3 text-blue-500" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <Card key={edu.id} className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-all duration-300 p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{edu.degree}</h4>
                  <p className="text-blue-500 font-semibold mb-3">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      {edu.duration}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2" />
                      {edu.location}
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm">{edu.description}</p>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            {certifications.length > 0 && (
              <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-6 flex items-center">
                  <svg className="mr-3 text-blue-500" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="7"/>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                  </svg>
                  Certifications
                </h3>
                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <Card key={cert.id} className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-all duration-300 p-4">
                      <h4 className="text-lg font-semibold text-white mb-1">{cert.name}</h4>
                      <p className="text-sm text-blue-500 mb-2">{cert.issuer} • {cert.date}</p>
                      <p className="text-sm text-gray-400">{cert.description}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
