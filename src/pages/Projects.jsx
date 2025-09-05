import React from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'MoodTracker App',
      author: 'Sarah Chen',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'A beautiful React app for tracking daily emotions and mental wellness',
      tags: ['React', 'TypeScript', 'Chart.js'],
      stars: 42,
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'Recipe Sharing Platform',
      author: 'Maya Patel',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Full-stack platform where users can share and discover new recipes',
      tags: ['Vue.js', 'Node.js', 'MongoDB'],
      stars: 67,
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'Study Buddy Finder',
      author: 'Alex Rodriguez',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Connect with study partners and join coding study groups',
      tags: ['React Native', 'Firebase', 'TypeScript'],
      stars: 38,
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'Sustainable Fashion App',
      author: 'Emma Watson',
      image: 'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'E-commerce app promoting sustainable and ethical fashion brands',
      tags: ['Next.js', 'Stripe', 'Tailwind'],
      stars: 89,
      github: '#',
      demo: '#'
    },
    {
      id: 5,
      title: 'Period Tracker',
      author: 'Zoe Kim',
      image: 'https://images.pexels.com/photos/3618162/pexels-photo-3618162.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Privacy-focused menstrual cycle tracking with health insights',
      tags: ['Flutter', 'Dart', 'SQLite'],
      stars: 156,
      github: '#',
      demo: '#'
    },
    {
      id: 6,
      title: 'Career Mentor Match',
      author: 'Lisa Thompson',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Platform connecting junior developers with experienced mentors',
      tags: ['Angular', 'NestJS', 'PostgreSQL'],
      stars: 73,
      github: '#',
      demo: '#'
    }
  ];

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Amazing
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Projects</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover incredible projects built by talented women in our community
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Star className="h-4 w-4" />
                    <span className="text-sm font-medium">{project.stars}</span>
                  </div>
                </div>
                
                <p className="text-sm text-purple-600 font-medium mb-3">
                  by {project.author}
                </p>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    className="flex items-center space-x-1 text-gray-600 hover:text-purple-600 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center space-x-1 text-gray-600 hover:text-teal-600 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="text-sm font-medium">Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Share Your Project
            </h3>
            <p className="mb-6 text-purple-100">
              Built something amazing? We'd love to feature it in our community gallery
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors">
              Submit Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;