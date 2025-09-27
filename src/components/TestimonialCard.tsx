import React from 'react';
import { Star } from 'lucide-react';
import { TestimonialCardProps } from '../types';

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
        ))}
      </div>
      <p className="text-gray-600 mb-6 italic">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center">
        <img 
          src={testimonial.image}
          alt={testimonial.imageAlt}
          className="w-12 h-12 rounded-full mr-4 object-cover"
        />
        <div>
          <div className="font-semibold text-gray-900">{testimonial.name}</div>
          <div className="text-sm text-gray-600">Band Score: {testimonial.bandScore}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
