export interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  features: string[];
  icon: React.ReactNode;
  isPopular?: boolean;
  borderColor?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  bandScore: string;
  quote: string;
  image: string;
  imageAlt: string;
}

export interface PracticeTool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

export interface NavbarProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export interface CourseCardProps {
  course: Course;
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
}
