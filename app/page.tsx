import { Hero, About, ProblemStatement, ProposedSolution, AIIntegration, KeyFeatures, Results } from "@/components/main/hero";
import { Skills } from "@/components/main/skills";
import { WhatWeDo } from "@/components/main/projects";
import { Freelancers } from "@/components/main/team";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-10">
        <Hero />
        <About />
        <ProblemStatement />
        <ProposedSolution />
        <AIIntegration />
        <KeyFeatures />
        <Skills />
        <WhatWeDo />
        <Results />
        <Freelancers />
      </div>
    </main>
  );
}
