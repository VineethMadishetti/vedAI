import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt } from 'react-icons/fa';

import { config } from '../config/content';

const FloatingButtons = () => {
  const callUrl = `tel:${config.contact.phone}`;

  const buttonVariants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    // Fixed position at the bottom-right of the screen
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}

      {/* Call Button */}
      <motion.a
        href={callUrl}
        aria-label="Call us"
        className="bg-accent-blue text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer"
        variants={buttonVariants}
        initial="initial"
        animate="animate"
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <FaPhoneAlt size={24} />
      </motion.a>
    </div>
  );
};

export default FloatingButtons;