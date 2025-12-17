import React from 'react';
import { Code2, Palette, Server, Wrench } from 'lucide-react';
import { skills } from '../data/mock';
import { Card } from './ui/card';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 size={28} />,
      skills: skills.languages,
      color: "blue"
    },
    {
      title: "Frontend",
      icon: <Palette size={28} />,
      skills: skills.frontend,
      color: "purple"
    },
    {
      title: "Backend & Database",
      icon: <Server size={28} />,
      skills: skills.backend,
      color: "green"
    },
    {
      title: "Tools & Others",
      icon: <Wrench size={28} />,
      skills: skills.tools,
      color: "orange"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
      purple: "text-purple-500 bg-purple-500/10 border-purple-500/20",
      green: "text-green-500 bg-green-500/10 border-green-500/20",
      orange: "text-orange-500 bg-orange-500/10 border-orange-500/20"
    };
    return colors[color];
  };

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-blue-500"></div>
          <p className="text-gray-400 mt-4 text-lg">Technologies and tools I work with</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-all duration-300 p-6">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-lg ${getColorClasses(category.color)} mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
