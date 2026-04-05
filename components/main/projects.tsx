"use client";

import { motion } from "framer-motion";
import { slideInFromLeft } from "@/lib/motion";

const SERVICES = [
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Creating beautiful, intuitive interfaces that users love. From wireframes to polished designs.",
  },
  {
    icon: "💻",
    title: "Web Development",
    description: "Building modern, responsive websites and web applications with cutting-edge technologies.",
  },
  {
    icon: "🤖",
    title: "AI Solutions",
    description: "Integrating artificial intelligence and machine learning to power smarter applications.",
  },
  {
    icon: "📱",
    title: "Mobile Development",
    description: "Crafting native and cross-platform mobile apps for iOS and Android.",
  },
];

export const WhatWeDo = () => {
  return (
    <section
      id="services"
      className="flex flex-col items-center justify-center py-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        What We Do
      </h1>
      <p className="text-gray-400 text-center max-w-2xl mb-12 px-4">
        We specialize in creating innovative digital solutions that help businesses grow and succeed.
      </p>
      <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-10">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInFromLeft(index * 0.2)}
            className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6 hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-white font-semibold text-xl mb-3">{service.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
