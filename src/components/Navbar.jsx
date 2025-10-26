// --- Navbar.jsx ---
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { config } from '../config/content';
import { useScrollPosition } from '../hooks/useScrollPosition';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const isScrolled = scrollPosition > 10;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuVariants = {
    hidden: { x: '100%', opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.3, ease: 'easeInOut' } },
  };

  const linkProps = {
    className: "text-blue-900 hover:text-red-600 active:text-red-600 transition-colors duration-300",
    onClick: () => setIsMenuOpen(false),
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-surface/80 backdrop-blur-lg border-b border-border-light shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#">
              <img className="h-10 w-auto" src={config.logo} alt="Ved AI Tech Logo" />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex md:items-center md:space-x-8">
              {config.navLinks.map((link) => (
                <a key={link.href} href={link.href} {...linkProps}>{link.title}</a>
              ))}
              <a href="#contact" className="bg-blue-900 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-300">
                Contact Us
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} aria-label="Open menu" className="text-blue-900">
                <FiMenu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            className="fixed inset-0 z-50 bg-surface p-6 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
               <img className="h-10 w-auto" src={config.logo} alt="Ved AI Tech Logo" />
               <button onClick={toggleMenu} aria-label="Close menu"><FiX className="h-6 w-6" /></button>
            </div>
            <nav className="flex flex-col items-center space-y-8 text-xl">
              {config.navLinks.map((link) => (
                <a key={link.href} href={link.href} {...linkProps}>{link.title}</a>
              ))}
               <a href="#contact" onClick={toggleMenu} className="bg-blue-900 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-md transition-colors duration-300 w-full text-center">
                Contact Us
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
