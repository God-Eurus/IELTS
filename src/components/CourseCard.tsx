import React from 'react';
import { CheckCircle } from 'lucide-react';
import { CourseCardProps } from '../types';

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border ${
      course.isPopular ? 'border-2 border-blue-200' : 'border-gray-100'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className={`w-16 h-16 ${course.borderColor || 'bg-blue-100'} rounded-xl flex items-center justify-center`}>
          {course.icon}
        </div>
        {course.isPopular && (
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        )}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-4">{course.title}</h3>
      <p className="text-gray-600 mb-6">{course.description}</p>
      <div className="text-2xl font-bold text-blue-600 mb-4">{course.price}</div>
      <ul className="space-y-2 mb-6">
        {course.features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-gray-600">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            {feature}
          </li>
        ))}
      </ul>
      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
        Enroll Now
      </button>
    </div>
  );
};

export default CourseCard;
