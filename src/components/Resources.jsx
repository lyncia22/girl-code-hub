import React from 'react';
import { BookOpen, Play, FileText, Download, Star, Clock } from 'lucide-react';

const Resources = () => {
  const categories = [
    {
      title: 'Web Development',
      color: 'purple',
      resources: [
        { title: 'HTML & CSS Fundamentals', type: 'tutorial', duration: '2h 30m', rating: 4.9 },
        { title: 'JavaScript ES6+ Guide', type: 'guide', duration: '1h 45m', rating: 4.8 },
        { title: 'React Complete Course', type: 'course', duration: '8h 15m', rating: 4.9 },
      ]
    },
    {
      title: 'Backend Development',
      color: 'pink',
      resources: [
        { title: 'Node.js for Beginners', type: 'tutorial', duration: '3h 20m', rating: 4.7 },
        { title: 'Database Design Patterns', type: 'guide', duration: '1h 30m', rating: 4.8 },
        { title: 'RESTful API Development', type: 'course', duration: '5h 45m', rating: 4.9 },
      ]
    },
    {
      title: 'Mobile Development',
      color: 'teal',
      resources: [
        { title: 'Flutter App Development', type: 'tutorial', duration: '4h 10m', rating: 4.6 },
        { title: 'iOS Development with Swift', type: 'course', duration: '12h 30m', rating: 4.8 },
        { title: 'React Native Guide', type: 'guide', duration: '2h 15m', rating: 4.7 },
      ]
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'tutorial':
        return <Play className="h-4 w-4" />;
      case 'guide':
        return <FileText className="h-4 w-4" />;
      case 'course':
        return <BookOpen className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const getColorClasses = (color) => {
    const colorMap = {
      purple: 'from-purple-600 to-purple-700 border-purple-200 hover:border-purple-300',
      pink: 'from-pink-600 to-pink-700 border-pink-200 hover:border-pink-300',
      teal: 'from-teal-600 to-teal-700 border-teal-200 hover:border-teal-300'
    };
    return colorMap[color] || colorMap.purple;
  };

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Learning
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Resources</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Curated tutorials, guides, and courses to accelerate your coding skills
          </p>
        </div>

        {/* Featured Resource */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-teal-600 rounded-2xl p-8 text-white">
            <div className="flex items-center mb-4">
              <Star className="h-6 w-6 text-yellow-300 mr-2" />
              <span className="text-sm font-semibold uppercase tracking-wide">Featured Resource</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Complete Full-Stack Development Bootcamp
            </h2>
            <p className="text-purple-100 mb-6 text-lg leading-relaxed">
              A comprehensive journey from frontend to backend, designed specifically for women entering tech. 
              Learn HTML, CSS, JavaScript, React, Node.js, and database management.
            </p>
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>24 hours</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-300" />
                <span>4.9 rating</span>
              </div>
              <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                Beginner Friendly
              </div>
            </div>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors">
              Start Learning
            </button>
          </div>
        </div>

        {/* Resource Categories */}
        <div className="space-y-12">
          {categories.map((category, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                {category.title}
              </h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.resources.map((resource, resourceIndex) => (
                  <div
                    key={resourceIndex}
                    className={`bg-white/80 backdrop-blur-sm border-2 ${getColorClasses(category.color)} rounded-xl p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-1 group cursor-pointer`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`bg-gradient-to-r ${getColorClasses(category.color)} text-white p-2 rounded-lg group-hover:scale-110 transition-transform duration-200`}>
                        {getTypeIcon(resource.type)}
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium">{resource.rating}</span>
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
                      {resource.title}
                    </h4>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span className="capitalize font-medium">{resource.type}</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{resource.duration}</span>
                      </div>
                    </div>

                    <button className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:from-purple-100 hover:to-pink-100 hover:text-purple-700 transition-all duration-200">
                      Start Learning
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Download Section */}
        <div className="mt-16 bg-white/80 backdrop-blur-sm rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Take Learning Offline
            </h3>
            <p className="text-gray-600 mb-6">
              Download our comprehensive coding cheat sheets and reference guides
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
                <Download className="h-4 w-4" />
                <span>JavaScript Cheat Sheet</span>
              </button>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-pink-600 to-teal-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
                <Download className="h-4 w-4" />
                <span>CSS Grid Guide</span>
              </button>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-teal-600 to-purple-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
                <Download className="h-4 w-4" />
                <span>React Hooks Reference</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
