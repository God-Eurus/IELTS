import { useCallback } from 'react';

export const useScrollToSection = (onMenuClose?: () => void) => {
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      onMenuClose?.();
    }
  }, [onMenuClose]);

  return scrollToSection;
};
