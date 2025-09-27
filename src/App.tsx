import React from 'react';
import {
  Navbar,
  Hero,
  Courses,
  PracticeTools,
  About,
  Testimonials,
  Footer
} from './components';
import { useMobileMenu, useScrollToSection } from './hooks';

function App() {
  const { isMenuOpen, toggleMenu, closeMenu } = useMobileMenu();
  const scrollToSection = useScrollToSection(closeMenu);

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        isMenuOpen={isMenuOpen}
        onToggleMenu={toggleMenu}
        onScrollToSection={scrollToSection}
      />

      <Hero />

      <Courses />

      <PracticeTools />

      <About />
      <Testimonials />
      <Footer onScrollToSection={scrollToSection} />
    </div>
  );
}

export default App;