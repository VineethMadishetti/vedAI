import React from "react";
import { motion, useAnimation } from "framer-motion";
import { FiDatabase, FiUserCheck, FiTrendingUp, FiLayers } from "react-icons/fi";
import { FaRobot } from "react-icons/fa";
import { config } from "../config/content";

const Services = () => {
  const topServices = [
    { title: "IT Staffing", icon: FiUserCheck },
    { title: "AI/ML & GenAI Solutions", icon: FaRobot },
    { title: "Data Engineering & MLOps", icon: FiDatabase },
    { title: "Consulting", icon: FiTrendingUp },
    { title: "Training & AI Readiness", icon: FiLayers },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.25 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-[#060b14] via-[#0c1526] to-[#16233a] py-20 sm:py-28"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08)_0%,transparent_80%)]"></div>
        <div className="absolute top-[-100px] left-[-120px] w-[420px] h-[420px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-[140px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-140px] right-[-100px] w-[420px] h-[420px] bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full blur-[140px] opacity-25 animate-ping"></div>
      </div>

      <div className="relative container mx-auto px-6 lg:px-12">
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 animate-gradient-x">
            {config.services.title}
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Empowering innovation through AI-driven products, automation, and digital transformation.
          </p>
        </div>

        {/* Top Services List */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-16 text-center">
          {topServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2 sm:flex-row flex-col sm:text-base text-sm text-white font-medium hover:text-cyan-400 transition-colors cursor-default"
              >
                <Icon className="text-cyan-400 text-xl sm:text-2xl" />
                <span>{service.title}</span>
              </div>
            );
          })}
        </div>

        {/* Services Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
          variants={containerVariants}
          initial="visible" // Always visible on mobile
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {config.services.items.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                initial={{ opacity: 1, y: 0 }} // Force immediate display on mobile
              >
                <div className="group relative bg-gradient-to-br from-[#111827]/80 to-[#1e293b]/80 border border-white/10 rounded-2xl p-[2px] hover:border-cyan-400/40 transition-all duration-500 shadow-[0_0_25px_rgba(56,189,248,0.08)] hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] h-full">
                  <div className="relative flex flex-col justify-start items-center text-center h-full min-h-[360px] p-8 rounded-2xl bg-[#0d1627]/90 transition-all duration-500 group-hover:bg-[#111f33]/90">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/0 via-transparent to-blue-400/0 opacity-0 group-hover:opacity-40 blur-xl transition-all duration-700"></div>
                    <div className="text-cyan-400 text-5xl mb-6 mt-2 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                      <IconComponent />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3 tracking-wide min-h-[56px] flex items-center justify-center">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-base leading-relaxed flex-grow max-w-[95%]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
