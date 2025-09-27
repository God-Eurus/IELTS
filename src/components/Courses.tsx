import React from 'react';
import { Target, Clock, Award } from 'lucide-react';
import CourseCard from './CourseCard';
import { Course } from '../types';

const Courses: React.FC = () => {
  const courses: Course[] = [
    {
      id: 'intensive',
      title: 'Intensive Course',
      description: '4-week intensive program covering all four IELTS skills with daily practice sessions and expert feedback.',
      price: '$299',
      features: [
        '20 hours of live classes',
        'Daily practice tests',
        'Personal tutor support'
      ],
      icon: <Target className="w-8 h-8 text-blue-600" />,
      borderColor: 'bg-blue-100'
    },
    {
      id: 'regular',
      title: 'Regular Course',
      description: '8-week comprehensive program with flexible scheduling, perfect for working professionals.',
      price: '$199',
      features: [
        '16 hours of live classes',
        'Weekly practice tests',
        'Group study sessions'
      ],
      icon: <Clock className="w-8 h-8 text-teal-600" />,
      borderColor: 'bg-teal-100'
    },
    {
      id: 'premium',
      title: 'Premium Course',
      description: '12-week premium program with 1-on-1 tutoring, unlimited practice tests, and score guarantee.',
      price: '$499',
      features: [
        '24 hours of live classes',
        'Unlimited practice tests',
        '1-on-1 tutoring sessions',
        'Score guarantee'
      ],
      icon: <Award className="w-8 h-8 text-orange-600" />,
      borderColor: 'bg-orange-100',
      isPopular: true
    }
  ];

  return (
    <section id="courses" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our IELTS Courses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our comprehensive range of IELTS preparation courses designed to fit your schedule and learning style.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
