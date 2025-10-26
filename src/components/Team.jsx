import React from "react";
import { motion } from "framer-motion";
import { config } from "../config/content";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";

// Background image
import TeamBgImage from "../assets/images/bg.webp";

const Team = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="team"
      className="relative overflow-hidden py-24 sm:py-28"
      style={{
        backgroundImage: `url(${TeamBgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f9fbff]/70 via-[#eef4ff]/70 to-[#e6f2ff]/70 -z-10"></div>

      {/* Soft Background Accents */}
      <div className="absolute top-[-100px] left-[-80px] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-300/20 blur-[100px] -z-10"></div>
      <div className="absolute bottom-[-120px] right-[-100px] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-purple-300/20 to-blue-200/20 blur-[100px] -z-10"></div>

      <div className="relative container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600">
            {config.team.title}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Meet the exceptional minds powering Ved AI Tech — a synergy of innovation, passion, and expertise.
          </p>
        </div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
          variants={containerVariants}
          initial="visible"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {config.team.members.map((member) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="group relative bg-white/70 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20 shadow-lg transition-transform duration-300"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500 opacity-70"></div>

              {/* Info Section */}
              <div className="text-center px-6 py-10 transition-opacity duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-cyan-600 font-semibold mb-1 tracking-wide">{member.role}</p>
                {member.qualification && (
                  <p className="text-indigo-500 text-sm font-medium mb-4">
                    {member.qualification}
                  </p>
                )}
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{member.bio}</p>

                {/* Social Icons */}
                <div className="flex justify-center gap-5">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-lg"
                    >
                      <FaLinkedin />
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-gray-500 hover:text-cyan-600 transition-colors duration-200 text-lg"
                    >
                      <FaEnvelope />
                    </a>
                  )}
                </div>
              </div>

              {/* Bottom Glow on Hover */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
