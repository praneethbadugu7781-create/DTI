"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            MIC College of Technology • AIML Branch
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-4xl md:text-6xl text-bold text-white max-w-[700px] w-auto h-auto"
        >
          <span>
            AI-Powered{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Portfolio Website
            </span>{" "}
            for Freelancers
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 my-5 max-w-[600px]"
        >
          Enhancing Freelancing with Intelligent Web Solutions. Explore freelancers and their real-world projects powered by AI.
        </motion.p>

        <motion.div variants={slideInFromLeft(1)} className="flex gap-4 flex-wrap">
          <Link
            href="#about"
            className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-lg inline-block"
          >
            Learn More
          </Link>
          <Link
            href="#features"
            className="py-3 px-6 border border-purple-500 text-center text-white cursor-pointer rounded-lg inline-block hover:bg-purple-500/20 transition-all"
          >
            View Features
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full hidden md:flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="floating effect"
          height={650}
          width={650}
          draggable={false}
          className="select-none"
        />
      </motion.div>
    </motion.div>
  );
};
