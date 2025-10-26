import { useState, useEffect } from 'react';

/**
 * A custom hook that tracks the vertical scroll position of the window.
 * @returns {number} The current vertical scroll position.
 */
export const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.pageYOffset);
    };

    // Set listener on component mount
    window.addEventListener('scroll', handleScroll);

    // Clean up listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return scrollPosition;
};