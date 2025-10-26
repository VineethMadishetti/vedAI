import React from "react";
import { motion } from "framer-motion";
import { config } from "../config/content";

const About = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.25 } },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#050505] via-[#0f172a] to-[#1e293b] py-20 sm:py-28"
    >
      {/* Soft AI-inspired glowing background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full blur-[160px] opacity-20"></div>

      <div className="relative container mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-14 items-center">
        
        {/* Image Section */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative group flex justify-center"
        >
          {/* Subtle glowing aura behind image */}
          <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-blue-500 to-cyan-500 opacity-30 group-hover:opacity-50 transition duration-700"></div>
          
          <motion.img
            src={config.about.image}
            alt="Ved AI Tech Team"
            className="relative rounded-2xl shadow-2xl w-full max-w-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            whileHover={{ scale: 1.04 }}
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 animate-gradient-x"
            variants={textVariants}
          >
            Where Intelligence Meets Innovation
          </motion.h2>

          <motion.p className="text-lg text-gray-300 mb-5 leading-relaxed" variants={textVariants}>
            Ved AI Tech brings together <span className="font-semibold text-cyan-400">AI and human creativity</span> to design
            intelligent, scalable, and people-focused solutions that empower both businesses and professionals to grow.
          </motion.p>

          <motion.p className="text-lg text-gray-400 leading-relaxed" variants={textVariants}>
            Our mission is to bridge innovation with impact — crafting solutions in
            <span className="text-blue-400 font-medium"> Generative AI</span>,
            <span className="text-blue-400 font-medium"> Data Science</span>,
            <span className="text-blue-400 font-medium"> ERP automation</span>, and
            <span className="text-blue-400 font-medium"> digital transformation</span> that enable real-world growth.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
