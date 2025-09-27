import React from 'react';
import { Mic, BookOpen, Brain, Users } from 'lucide-react';

interface PracticeTool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

const PracticeTools: React.FC = () => {
  const tools: PracticeTool[] = [
    {
      id: 'speaking',
      title: 'AI Speaking Practice',
      description: 'Practice speaking with our AI-powered system that provides instant feedback on pronunciation, fluency, and grammar.',
      icon: <Mic className="w-8 h-8" />,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 'mock-tests',
      title: 'Full-Length Mock Tests',
      description: 'Take realistic IELTS practice tests with detailed analytics and performance insights to track your progress.',
      icon: <BookOpen className="w-8 h-8" />,
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600'
    },
    {
      id: 'ai-prediction',
      title: 'AI Band Score Prediction',
      description: 'Get accurate band score predictions using our advanced AI that analyzes your performance across all four skills.',
      icon: <Brain className="w-8 h-8" />,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      id: 'tutoring',
      title: 'Expert 1-on-1 Tutoring',
      description: 'Work with certified IELTS instructors who provide personalized guidance tailored to your specific needs and goals.',
      icon: <Users className="w-8 h-8" />,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <section id="practice" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Practice Tests & Tools
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access our comprehensive suite of practice tests and AI-powered tools to maximize your IELTS preparation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool) => (
            <div key={tool.id} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className={`w-16 h-16 ${tool.iconBg} rounded-xl flex items-center justify-center mb-6`}>
                <div className={tool.iconColor}>
                  {tool.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{tool.title}</h3>
              <p className="text-gray-600 mb-4">{tool.description}</p>
              <div className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Try Now →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeTools;
