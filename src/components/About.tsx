import React, { useState } from 'react';
import { Code, Palette, Zap, Users, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<string>('frontend');

  const skills = {
    frontend: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Next.js', level: 88 },
      { name: 'Vue.js', level: 75 },
    ],
    backend: [
      { name: 'Node.js', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'MongoDB', level: 82 },
      { name: 'Express', level: 88 },
    ],
    tools: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 70 },
      { name: 'Figma', level: 85 },
      { name: 'Webpack', level: 80 },
    ],
  };

  const values = [
    {
      icon: <Code className="h-8 w-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code that stands the test of time.',
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: 'Design First',
      description: 'Believing that great user experience starts with thoughtful design and attention to detail.',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Performance',
      description: 'Optimizing every aspect of applications for speed, efficiency, and user satisfaction.',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Collaboration',
      description: 'Working closely with teams and clients to bring visions to life through open communication.',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Me</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate developer with a love for creating digital experiences that matter
          </p>
        </div>

        {/* Personal Story */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-96 bg-gradient-to-br from-blue-400 via-purple-500 to-emerald-400 rounded-2xl"></div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">My Journey</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Started my journey in web development 3+ years ago with a simple "Hello World" program. 
                  What began as curiosity quickly transformed into a passionate career creating digital experiences.
                </p>
                <p>
                  Today, I specialize in full-stack development with a focus on React, Node.js, and modern web technologies. 
                  I believe in writing clean, maintainable code and creating user interfaces that are both beautiful and functional.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, 
                  or sharing knowledge with the developer community.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="flex items-center text-blue-600">
                  <Award className="h-5 w-5 mr-2" />
                  <span>Certified Developer</span>
                </div>
                <div className="flex items-center text-emerald-600">
                  <Heart className="h-5 w-5 mr-2" />
                  <span>Open Source Contributor</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
            <p className="text-xl text-gray-600">Technologies and tools I work with</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Skill Categories */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {Object.keys(skills).map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveSkill(category)}
                  className={`px-6 py-3 rounded-full font-semibold capitalize transition-all duration-200 ${
                    activeSkill === category
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Skill Bars */}
            <div className="space-y-6">
              {skills[activeSkill as keyof typeof skills].map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-700">{skill.name}</span>
                    <span className="text-sm text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-1000 group-hover:from-blue-600 group-hover:to-emerald-600"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What I Believe In</h2>
            <p className="text-xl text-gray-600">The principles that guide my work</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="text-blue-600 mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;