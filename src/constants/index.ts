export const COMPANY_INFO = {
  name: 'IELTS Pro Academy',
  email: 'info@ieltsproacademy.com',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Education Street',
    district: 'Learning District',
    city: 'New York, NY 10001'
  }
} as const;

export const STATS = {
  studentsTrained: '15,000+',
  averageBandScore: '8.5+',
  successRate: '98%',
  yearsExperience: '10+',
  expertInstructors: '50+',
  countriesServed: '25+',
  targetScoreAchievement: '95%',
  studentRating: '4.9★'
} as const;

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'YouTube', href: '#' }
] as const;

export const NAVIGATION_LINKS = [
  { name: 'Home', sectionId: 'home' },
  { name: 'Courses', sectionId: 'courses' },
  { name: 'Practice Tests', sectionId: 'practice' },
  { name: 'About', sectionId: 'about' },
  { name: 'Contact', sectionId: 'contact' }
] as const;

export const FOOTER_LINKS = {
  quickLinks: [
    { name: 'About Us', sectionId: 'about' },
    { name: 'Courses', sectionId: 'courses' },
    { name: 'Practice Tests', sectionId: 'practice' },
    { name: 'Success Stories', href: '#' },
    { name: 'Blog', href: '#' }
  ],
  services: [
    { name: 'Speaking Practice', href: '#' },
    { name: 'Writing Correction', href: '#' },
    { name: 'Mock Tests', href: '#' },
    { name: '1-on-1 Tutoring', href: '#' },
    { name: 'Group Classes', href: '#' }
  ]
} as const;

export const LEGAL_LINKS = [
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
  { name: 'Cookie Policy', href: '#' }
] as const;
