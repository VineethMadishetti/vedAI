import React from "react";
import { motion } from "framer-motion";
import { config } from "../config/content";

const Clients = () => {
  const clientLogos = config.clients.logos;

  return (
    <section id="clients" className="py-20 sm:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {config.clients.title}
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by industry leaders worldwide
          </p>
        </div>

        {/* Direct Logo Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-10 lg:gap-14">
            {clientLogos.map((client, index) => (
              <motion.img
                key={index}
                src={client.src}
                alt={client.alt}
                className="h-16 lg:h-20 w-auto object-contain opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                title={client.alt}
              />
            ))}
          </div>
        </div>

        {/* Simple Counter */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-100">
            <span className="text-gray-700 font-semibold">
              {clientLogos.length}+ Trusted Clients
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;