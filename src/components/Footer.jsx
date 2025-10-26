import React from "react";
import { config } from "../config/content";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiDatabase,
  FiUserCheck,
  FiTrendingUp,
  FiLayers,
} from "react-icons/fi";
import { FaRobot } from "react-icons/fa";
import logo from "../assets/logos/VedAi-logo.webp";

const Footer = () => {
  return (
    <footer className="relative bg-[#0d0f16] text-gray-300 pt-16 pb-10 overflow-hidden">
      {/* === Decorative Gradient Overlay === */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-transparent to-black/70 pointer-events-none"></div>

      <div className="relative container mx-auto px-6 md:px-12 z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* === Logo + About === */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <img
              src={logo}
              alt="Company Logo"
              className="w-28 h-auto mb-2 drop-shadow-lg"
            />
            <p className="text-gray-400 leading-relaxed max-w-xs">
              {config.company?.description ||
                "Empowering businesses with AI, Data, and Engineering excellence — transforming ideas into intelligent solutions."}
            </p>
          </div>

          {/* === Our Services === */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 relative after:content-[''] after:block after:w-10 after:h-1 after:bg-cyan-500 after:mt-2">
              Our Services
            </h3>
            <div className="grid grid-cols-1 gap-y-3 text-gray-400">
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-all duration-300">
                <FiUserCheck className="text-cyan-400 w-5 h-5" />
                <span>IT Staffing</span>
              </div>
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-all duration-300">
                <FaRobot className="text-cyan-400 w-5 h-5" />
                <span>AI/ML & GenAI Solutions</span>
              </div>
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-all duration-300">
                <FiDatabase className="text-cyan-400 w-5 h-5" />
                <span>Data Engineering & MLOps</span>
              </div>
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-all duration-300">
                <FiTrendingUp className="text-cyan-400 w-5 h-5" />
                <span>Consulting</span>
              </div>
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-all duration-300">
                <FiLayers className="text-cyan-400 w-5 h-5" />
                <span>Training & AI Readiness</span>
              </div>
            </div>
          </div>

          {/* === Quick Links === */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 relative after:content-[''] after:block after:w-10 after:h-1 after:bg-cyan-500 after:mt-2">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white transition-colors">
                  Impact
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* === Contact Info === */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 relative after:content-[''] after:block after:w-10 after:h-1 after:bg-cyan-500 after:mt-2">
              Contact Us
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                <a
                  href="https://maps.app.goo.gl/y3DVVA3qanMPHVr59"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Hyderabad, Telangana, India
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a
                  href="tel:+917207866446"
                  className="hover:text-white transition-colors"
                >
                  +91-7207866446
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a
                  href="mailto:contact@vedaitech.com"
                  className="hover:text-white transition-colors"
                >
                  contact@vedaitech.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* === Divider === */}
        <hr className="my-10 border-gray-700" />

        {/* === Bottom Bar === */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">
              {config.company?.name || "VedAI Tech Pvt. Ltd"}
            </span>{" "}
            — All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Designed & Developed by{" "}
            <a
              href={config.footer.developer.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 font-semibold hover:text-cyan-300 underline transition-colors"
            >
              {config.footer.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
