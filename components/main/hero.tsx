"use client";

import { HeroContent } from "@/components/sub/hero-content";

export const Hero = () => {
  return (
    <div className="relative flex flex-col h-full w-full">
      <video
        autoPlay
        muted
        loop
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      <HeroContent />
    </div>
  );
};

// About Section Component
export const About = () => {
  return (
    <section id="about" className="py-20 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center mb-10">
          About
        </h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <h3 className="text-purple-400 font-semibold text-lg mb-2">🎓 MIC College of Technology</h3>
              <p className="text-gray-400">AIML Branch - Artificial Intelligence & Machine Learning</p>
            </div>
            <div className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <h3 className="text-cyan-400 font-semibold text-lg mb-2">🌐 Digital Presence is Essential</h3>
              <p className="text-gray-400">A strong online identity is critical for freelancers to stand out in a competitive market.</p>
            </div>
            <div className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <h3 className="text-purple-400 font-semibold text-lg mb-2">🤖 AI Improves Interaction</h3>
              <p className="text-gray-400">Integrating AI brings smart, adaptive experiences tailored to each visitor's needs.</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <h3 className="text-cyan-400 font-semibold text-lg mb-2">📈 Rapid Growth of Freelancing</h3>
              <p className="text-gray-400">The global freelance market is expanding rapidly, with millions joining the gig economy each year.</p>
            </div>
            <div className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <h3 className="text-purple-400 font-semibold text-lg mb-2">💼 Portfolio as Digital Identity</h3>
              <p className="text-gray-400">A well-designed portfolio website serves as a freelancer's digital business card and resume.</p>
            </div>
            <div className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <h3 className="text-cyan-400 font-semibold text-lg mb-2">✨ Enhanced User Experience</h3>
              <p className="text-gray-400">Intelligent features create seamless, engaging, and efficient interactions for potential clients.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Problem Statement Section
export const ProblemStatement = () => {
  const problems = [
    { icon: "🌐", title: "Lack of Online Presence", desc: "Many skilled freelancers have no dedicated platform to showcase their work to global clients." },
    { icon: "📉", title: "Difficulty Attracting Clients", desc: "Without a professional portfolio, freelancers lose opportunities to competitors with stronger visibility." },
    { icon: "⏱️", title: "Delayed Communication", desc: "Slow response times to client inquiries result in missed leads and reduced conversion rates." },
    { icon: "🎯", title: "No Personalization", desc: "Static portfolio sites fail to adapt content dynamically to different client profiles or needs." },
    { icon: "💬", title: "Limited Interaction", desc: "Traditional portfolios offer no two-way engagement or intelligent assistance for visiting clients." },
  ];

  return (
    <section id="problem" className="py-20 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center mb-4">
          Problem Statement
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Challenges faced by freelancers in the digital marketplace
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <div key={i} className="bg-[#0a0a1a]/80 border border-red-500/30 rounded-xl p-6 hover:border-red-500/60 transition-all">
              <div className="text-3xl mb-3">{problem.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{problem.title}</h3>
              <p className="text-gray-400 text-sm">{problem.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Proposed Solution Section
export const ProposedSolution = () => {
  const solutions = [
    { icon: "🚀", title: "AI-Powered Portfolio Platform", desc: "A dynamic, intelligent website that evolves based on user behavior and preferences." },
    { icon: "💼", title: "Project & Skill Showcase", desc: "Structured sections to highlight projects, skills, and achievements in a compelling visual format." },
    { icon: "📧", title: "Direct Client Communication", desc: "Built-in contact and messaging tools enabling real-time, seamless client outreach." },
    { icon: "🤖", title: "AI Chatbot Support", desc: "An intelligent chatbot handles FAQs, collects leads, and guides visitors 24/7 automatically." },
    { icon: "✨", title: "Personalized Recommendations", desc: "AI algorithms surface the most relevant work samples tailored to each visitor's interests." },
  ];

  return (
    <section id="solution" className="py-20 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center mb-4">
          Proposed Solution
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Our AI-powered approach to solving freelancer challenges
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, i) => (
            <div key={i} className="bg-[#0a0a1a]/80 border border-green-500/30 rounded-xl p-6 hover:border-green-500/60 transition-all">
              <div className="text-3xl mb-3">{solution.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{solution.title}</h3>
              <p className="text-gray-400 text-sm">{solution.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// AI Integration Section
export const AIIntegration = () => {
  const features = [
    { icon: "💬", title: "AI Chatbot for Instant Response", desc: "NLP-powered chatbot answers client questions instantly, available around the clock without manual effort." },
    { icon: "🎯", title: "Recommendation System", desc: "Machine learning models analyze visitor behavior to surface the most relevant portfolio content." },
    { icon: "⚡", title: "Automated Query Handling", desc: "Routine client inquiries are automatically categorized, responded to, and logged without human intervention." },
    { icon: "🧠", title: "Personalized Suggestions", desc: "The AI tailors project highlights and skill showcases dynamically based on the client's industry or interest." },
  ];

  return (
    <section id="ai-integration" className="py-20 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center mb-4">
          AI Integration
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Intelligent features powering the next generation of portfolios
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-[#2A0E61] rounded-xl p-8 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-white font-semibold text-xl mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Key Features Section
export const KeyFeatures = () => {
  const features = [
    { icon: "🏠", title: "Home Section", desc: "A visually striking landing hero with tagline, profile, and call-to-action for visitors." },
    { icon: "👤", title: "About Section", desc: "Detailed freelancer bio, skills summary, and professional background in an engaging layout." },
    { icon: "📂", title: "Project Showcase", desc: "Filterable gallery of past work with case study details, screenshots, and live links." },
    { icon: "📧", title: "Contact System", desc: "Integrated form, social links, and direct booking options for client communication." },
    { icon: "🤖", title: "AI Chatbot & Smart Recommendations", desc: "24/7 intelligent assistant with dynamic content recommendations for every visitor." },
    { icon: "📱", title: "Responsive Design", desc: "Fully adaptive layout ensuring a flawless experience on mobile, tablet, and desktop." },
  ];

  return (
    <section id="features" className="py-20 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center mb-4">
          Key Features
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Everything a freelancer needs in one platform
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6 hover:border-purple-500 transition-all hover:shadow-lg hover:shadow-purple-500/10">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Results Section
export const Results = () => {
  const results = [
    { num: "01", title: "Improved Engagement", desc: "Users interacted more frequently and meaningfully, with session durations increasing significantly after AI integration." },
    { num: "02", title: "Faster Response Time", desc: "Automated AI-driven responses reduced average reply latency, creating a smoother communication flow." },
    { num: "03", title: "Higher Client Satisfaction", desc: "Personalized experiences and intelligent assistance resulted in measurably higher satisfaction scores." },
    { num: "04", title: "Increased Opportunities", desc: "Demonstrating AI-enhanced web skills opened new project opportunities and positioned freelancers as premium professionals." },
  ];

  return (
    <section id="results" className="py-20 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center mb-12">
          Results
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {results.map((result, i) => (
            <div key={i} className="flex gap-6 bg-[#0a0a1a]/80 border border-[#2A0E61] rounded-xl p-6">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                {result.num}
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl mb-2">{result.title}</h3>
                <p className="text-gray-400">{result.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
