import React from 'react';
import { STATS } from '../constants';

const About: React.FC = () => {
  const stats = [
    { value: STATS.yearsExperience, label: 'Years Experience' },
    { value: STATS.expertInstructors, label: 'Expert Instructors' },
    { value: STATS.countriesServed, label: 'Countries Served' },
    { value: STATS.targetScoreAchievement, label: 'Target Score Achievement' }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About IELTS Pro Academy
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            With over 10 years of experience in IELTS preparation, we've helped thousands of students achieve their dream scores and unlock opportunities worldwide.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At IELTS Pro Academy, we believe that language should never be a barrier to achieving your dreams. Our mission is to provide world-class IELTS preparation that combines proven teaching methodologies with innovative technology.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Founded by a team of certified IELTS instructors and education technology experts, we've developed a comprehensive learning system that adapts to each student's unique learning style and pace.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="IELTS instructors teaching"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{STATS.studentRating}</div>
                  <div className="text-sm text-gray-600">Student Rating</div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
