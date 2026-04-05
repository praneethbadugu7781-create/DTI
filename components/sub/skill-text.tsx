"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
      >
        <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">
          Our Technology Stack
        </h1>
      </motion.div>

      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-[30px] md:text-[40px] text-white font-medium mt-[10px] text-center mb-[15px]"
      >
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Skills
        </span>{" "}
        That Drive Innovation
      </motion.div>

      <motion.div
        variants={slideInFromRight(0.5)}
        className="text-[16px] md:text-[20px] text-gray-400 mb-10 mt-[10px] text-center max-w-2xl px-4"
      >
        We leverage cutting-edge technologies to build powerful, scalable, and beautiful applications.
      </motion.div>
    </div>
  );
};
