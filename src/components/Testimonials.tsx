import React from 'react';
import TestimonialCard from './TestimonialCard';
import { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 'sarah-chen',
      name: 'Sarah Chen',
      bandScore: '8.0',
      quote: 'The AI speaking practice was a game-changer for me. I went from band 6.5 to 8.0 in just 2 months. The personalized feedback helped me improve my pronunciation significantly.',
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
      imageAlt: 'Sarah Chen'
    },
    {
      id: 'michael-rodriguez',
      name: 'Michael Rodriguez',
      bandScore: '7.5',
      quote: 'The mock tests were incredibly realistic and the detailed feedback helped me identify exactly where I needed to improve. Achieved my target score of 7.5 on my first attempt!',
      image: 'https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=150',
      imageAlt: 'Michael Rodriguez'
    },
    {
      id: 'priya-patel',
      name: 'Priya Patel',
      bandScore: '7.5',
      quote: 'The expert tutoring sessions were exceptional. My tutor understood my weaknesses and created a personalized study plan. I improved from 6.0 to 7.5 in writing!',
      image: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=150',
      imageAlt: 'Priya Patel'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600">
            Hear from students who achieved their dream scores with our help.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
