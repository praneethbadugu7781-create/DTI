"use client";

import { ProjectCard } from "@/components/sub/project-card";

export const Freelancers = () => {
  return (
    <section
      id="freelancers"
      className="flex flex-col items-center justify-center py-20 px-10"
    >
      <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4">
        Our Freelancers
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-2xl">
        Professional UI/UX and Web Development Team
      </p>
      <div className="max-w-md">
        <ProjectCard
          src="/projects/uxi-logo.png"
          title="UXI Team"
          description="UI/UX and web development team - a professional team dedicated to creating stunning user interfaces and exceptional web experiences. We specialize in modern design principles and cutting-edge development technologies."
          link="https://uxitech.in"
        />
      </div>
    </section>
  );
};
