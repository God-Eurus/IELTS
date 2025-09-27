import React from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import { NavbarProps } from '../types';
import { COMPANY_INFO, NAVIGATION_LINKS } from '../constants';

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, onToggleMenu, onScrollToSection }) => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">{COMPANY_INFO.name}</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION_LINKS.map((link) => (
              <button 
                key={link.name}
                onClick={() => onScrollToSection(link.sectionId)} 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {link.name}
              </button>
            ))}
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Book Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={onToggleMenu}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 shadow-lg">
            <div className="px-4 py-4 space-y-4">
              {NAVIGATION_LINKS.map((link) => (
                <button 
                  key={link.name}
                  onClick={() => onScrollToSection(link.sectionId)} 
                  className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  {link.name}
                </button>
              ))}
              <button className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Book Free Trial
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
