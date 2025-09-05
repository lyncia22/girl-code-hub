import React from 'react';
import { MapPin, Calendar, Users, Award, MessageCircle } from 'lucide-react';

const Community = () => {
  const members = [
    {
      name: 'Lyncia Chiguri',
      role: 'Senior Frontend Developer',
      company: 'Google',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=300',
      expertise: ['React', 'TypeScript', 'UI/UX'],
      contributions: 42
    },
    {
      name: 'Aminah Zhou',
      role: 'Full-Stack Engineer',
      company: 'Microsoft',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300',
      expertise: ['Node.js', 'Python', 'AWS'],
      contributions: 38
    },
    {
      name: 'Isabella Chen',
      role: 'Machine Learning Engineer',
      company: 'Meta',
      avatar: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=300',
      expertise: ['Python', 'TensorFlow', 'Data Science'],
      contributions: 56
    },
    {
      name: 'Mia Davis',
      role: 'DevOps Engineer',
      company: 'Amazon',
      avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300',
      expertise: ['Docker', 'Kubernetes', 'CI/CD'],
      contributions: 29
    }
  ];

  const events = [
    {
      title: 'Women in Tech Meetup',
      date: 'March 15, 2025',
      time: '6:00 PM PST',
      location: 'San Francisco, CA',
      type: 'In-Person',
      attendees: 45
    },
    {
      title: 'React Workshop Series',
      date: 'March 22, 2025',
      time: '2:00 PM EST',
      location: 'Virtual',
      type: 'Online',
      attendees: 128
    },
    {
      title: 'Code & Coffee Morning',
      date: 'March 28, 2025',
      time: '10:00 AM CST',
      location: 'Austin, TX',
      type: 'In-Person',
      attendees: 32
    }
  ];

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Community</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Meet amazing women who are making their mark in technology
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: 'Active Members', value: '2,547', icon: <Users className="h-6 w-6" /> },
            { label: 'Projects Shared', value: '1,203', icon: <Award className="h-6 w-6" /> },
            { label: 'Monthly Events', value: '24', icon: <Calendar className="h-6 w-6" /> },
            { label: 'Code Reviews', value: '856', icon: <MessageCircle className="h-6 w-6" /> },
          ].map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center hover:shadow-md transition-all duration-200">
              <div className="text-purple-600 mb-2 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Members */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Community
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Leaders</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="text-center">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-purple-600 font-medium text-sm mb-1">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    {member.company}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4 justify-center">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-center space-x-1 text-sm text-gray-600">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span>{member.contributions} contributions</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Upcoming
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Events</span>
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-purple-100 hover:border-purple-200 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    event.type === 'Online' 
                      ? 'bg-gradient-to-r from-teal-100 to-teal-200 text-teal-700'
                      : 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700'
                  }`}>
                    {event.type}
                  </span>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">{event.attendees}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {event.title}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date} at {event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg font-medium hover:shadow-md hover:scale-105 transition-all duration-200">
                  Join Event
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Join Community CTA */}
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-purple-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Join Our Community?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Connect with like-minded women, share your projects, and grow your career in tech
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200">
                Sign Up Now
              </button>
              <button className="border-2 border-purple-300 text-purple-700 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;