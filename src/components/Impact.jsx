import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { config } from "../config/content";
import {
  FaBrain,
  FaUsers,
  FaChartLine,
  FaRocket,
  FaAward,
  FaCogs,
} from "react-icons/fa";

const iconPalette = [
  { icon: FaBrain, color: "from-pink-500 to-orange-400" },
  { icon: FaUsers, color: "from-green-500 to-emerald-400" },
  { icon: FaChartLine, color: "from-blue-500 to-cyan-400" },
  { icon: FaRocket, color: "from-purple-500 to-indigo-400" },
  { icon: FaAward, color: "from-yellow-500 to-amber-400" },
  { icon: FaCogs, color: "from-red-500 to-pink-400" },
];

const Impact = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section
      id="impact"
      className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-b from-[#f8fbff] via-[#f3f8ff] to-[#e8f4ff]"
    >
      {/* Soft Background Shapes */}
      <div className="absolute top-[-60px] left-[-80px] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-blue-200/30 to-cyan-200/20 blur-[120px] -z-10"></div>
      <div className="absolute bottom-[-80px] right-[-60px] w-[320px] h-[320px] rounded-full bg-gradient-to-tr from-purple-200/30 to-indigo-200/20 blur-[120px] -z-10"></div>

      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 animate-gradient-x">
            {config.impact.title}
          </h2>
          <p className="text-gray-600 text-lg sm:text-base max-w-2xl mx-auto leading-relaxed">
            A measurable footprint of innovation, intelligence, and impact.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {config.impact.stats.map((stat, index) => {
            const Icon = iconPalette[index % iconPalette.length].icon;
            const color = iconPalette[index % iconPalette.length].color;

            // ✅ Safely extract number and suffix
            let endValue = 0;
            let suffix = "";

            if (typeof stat.value === "string") {
              const match = stat.value.match(/(\d+(\.\d+)?)/); // match number (supports decimals)
              endValue = match ? parseFloat(match[1]) : 0;
              if (stat.value.includes("+")) suffix = "+";
              else if (stat.value.includes("%")) suffix = "%";
            } else if (typeof stat.value === "number") {
              endValue = stat.value;
            }

            return (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="group relative flex flex-col items-center justify-center text-center bg-white/90 rounded-3xl shadow-xl border border-gray-100 transition-all duration-300 p-6 sm:p-8 hover:bg-white"
              >
                {/* Icon */}
                <div
                  className={`mb-4 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${color} text-white text-2xl sm:text-3xl shadow-md relative`}
                >
                  <div className="absolute w-20 h-20 rounded-full bg-white/10 blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500"></div>
                  <Icon className="relative z-10" />
                </div>

                {/* Animated Number */}
                <h3 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 mb-2">
                  {endValue > 0 ? (
                    <CountUp
                      start={0}
                      end={endValue}
                      duration={2}
                      suffix={suffix}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                  ) : (
                    "0"
                  )}
                </h3>

                {/* Label */}
                <p className="text-gray-700 text-sm sm:text-base font-medium leading-snug">
                  {stat.label}
                </p>

                {/* Hover Accent */}
                <div className="mt-3 h-[4px] w-0 group-hover:w-2/3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-500"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
