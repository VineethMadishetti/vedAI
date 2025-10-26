// src/components/Hero.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { config } from '../config/content';
import HeroVisual from '../assets/images/hero-bg2.webp'; // <-- Add your new hero image here

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section id="hero" className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-100 via-white to-cyan-100 bg-[length:200%_200%] animate-subtle-gradient"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <motion.div
          className="grid md:grid-cols-2 gap-8 items-center h-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content */}
          <div className="text-center md:text-left">
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-text leading-tight tracking-tight mb-6"
              variants={itemVariants}
            >
              Transforming Business with <span className="text-accent-blue">Intelligent AI</span> Solutions
            </motion.h1>

            <motion.p
              className="text-lg text-secondary-text max-w-xl mx-auto md:mx-0 mb-8"
              variants={itemVariants}
            >
              {config.hero.subtitle} We build smart, scalable, and people-focused solutions that accelerate growth and innovation.
            </motion.p>

            <motion.div variants={itemVariants}>
              <a
                href="#services"
                className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-hover text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-accent-blue/30"
              >
                Explore Our Services
                <FiArrowRight />
              </a>
            </motion.div>
          </div>

          {/* Visual Content with Floating Card Effect */}
          <motion.div className="relative" variants={itemVariants}>
            <div className="aspect-video p-4 bg-white/50 backdrop-blur-md rounded-2xl shadow-2xl ring-1 ring-black/5 transform-gpu transition-transform hover:-translate-y-2 hover:rotate-1">
               <img src={HeroVisual} alt="AI Data Visualization" className="rounded-lg object-cover w-full h-full shadow-lg"/>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;