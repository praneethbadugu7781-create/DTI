"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  links?: { text: string; url: string }[];
  isError?: boolean;
};

type QuickReply = {
  label: string;
  query: string;
  icon?: string;
};

type Intent = {
  name: string;
  patterns: string[];
  response: string;
  links?: { text: string; url: string }[];
  followUp?: QuickReply[];
};

// Conversation starters
const CONVERSATION_STARTERS = [
  { icon: "🎯", text: "What services do you offer?", query: "What services do you offer?" },
  { icon: "🤖", text: "Tell me about AI integration", query: "Tell me about your AI capabilities" },
  { icon: "💼", text: "How can I hire you?", query: "How can I work with you?" },
  { icon: "🚀", text: "Show me your projects", query: "Show me your projects" },
];

// Knowledge Base with intents, patterns, and rich responses
const KNOWLEDGE_BASE: Intent[] = [
  {
    name: "greeting_hello",
    patterns: ["hello", "hi", "hey", "hola", "greetings", "good morning", "good afternoon", "good evening", "howdy", "sup", "what's up"],
    response: "Hello! 👋 Welcome to the AI-Powered Freelancer Portfolio!\n\nI'm **Nova**, your intelligent assistant built with NLP technology. I can help you:\n\n• 🎯 Explore our services\n• 🤖 Learn about AI integration\n• 💼 Connect with freelancers\n• 📚 Understand our methodology\n\nWhat would you like to know?",
    followUp: [
      { label: "🎯 Our Services", query: "What services do you offer?", icon: "services" },
      { label: "🤖 AI Features", query: "Tell me about AI integration", icon: "ai" },
      { label: "💼 Hire Us", query: "How can I work with you?", icon: "hire" },
    ],
  },
  {
    name: "farewell",
    patterns: ["bye", "goodbye", "see you", "later", "cya", "farewell", "take care", "gotta go"],
    response: "Goodbye! 👋 It was wonderful chatting with you!\n\nRemember, I'm available 24/7 if you have any questions. Feel free to come back anytime.\n\nHave an amazing day! ✨",
  },
  {
    name: "thanks",
    patterns: ["thank", "thanks", "appreciate", "grateful", "thx", "ty", "awesome", "great"],
    response: "You're very welcome! 😊\n\nI'm always here to help. Is there anything else you'd like to explore about our AI-powered portfolio platform?",
    followUp: [
      { label: "📧 Contact Us", query: "How to contact you?", icon: "contact" },
      { label: "🔍 Learn More", query: "Tell me more about the project", icon: "about" },
    ],
  },
  {
    name: "about_project",
    patterns: ["about", "what is this", "tell me more", "explain", "purpose", "goal", "aim"],
    response: "**AI-Powered Freelancer Portfolio** 🚀\n\nThis project is developed by the **AIML Branch** at **MIC College of Technology**.\n\n**Our Mission:**\nEnhancing freelancing with intelligent web solutions by combining AI and modern web development.\n\n**Key Highlights:**\n• 🤖 AI-powered chatbot (that's me!)\n• 🎯 Smart recommendations\n• 💼 Professional portfolio showcase\n• 📱 Fully responsive design\n• ⚡ Real-time interactions",
    followUp: [
      { label: "🔧 Methodology", query: "What's your methodology?", icon: "method" },
      { label: "📊 Results", query: "What results did you achieve?", icon: "results" },
    ],
  },
  {
    name: "problem_statement",
    patterns: ["problem", "issue", "challenge", "why", "need", "pain point"],
    response: "**Problems We're Solving** 🎯\n\n• 🌐 **Lack of Online Presence** - Many freelancers have no platform to showcase work\n• 📉 **Difficulty Attracting Clients** - No professional visibility\n• ⏱️ **Delayed Communication** - Slow response times\n• 🎯 **No Personalization** - Static portfolios don't adapt\n• 💬 **Limited Interaction** - No intelligent assistance\n\nOur AI-powered solution addresses all these challenges!",
    followUp: [
      { label: "✅ Our Solution", query: "What's your solution?", icon: "solution" },
      { label: "🤖 AI Features", query: "How does AI help?", icon: "ai" },
    ],
  },
  {
    name: "solution",
    patterns: ["solution", "solve", "fix", "approach", "how do you"],
    response: "**Our AI-Powered Solution** ✨\n\n• 🚀 **Dynamic Portfolio Platform** - Intelligent, evolving websites\n• 💼 **Project & Skill Showcase** - Compelling visual formats\n• 📧 **Direct Communication** - Real-time client outreach\n• 🤖 **AI Chatbot** - 24/7 intelligent assistance (that's me!)\n• 🎯 **Personalized Recommendations** - Tailored content for each visitor",
    followUp: [
      { label: "🔧 Tech Stack", query: "What technologies do you use?", icon: "tech" },
      { label: "📊 Results", query: "What results did you achieve?", icon: "results" },
    ],
  },
  {
    name: "methodology",
    patterns: ["methodology", "method", "process", "how did you", "development", "workflow", "steps"],
    response: "**Our Development Methodology** 📋\n\n**1. Requirement Analysis** 📝\nIdentifying freelancer needs & system requirements\n\n**2. UI/UX Design** 🎨\nWireframes, prototypes, user flows\n\n**3. Development** 💻\nFrontend, backend, database components\n\n**4. AI Integration** 🤖\nChatbot, recommendations, personalization\n\n**5. Testing & Deployment** 🚀\nQA testing, optimization, production launch",
    followUp: [
      { label: "🔧 Tech Stack", query: "What technologies do you use?", icon: "tech" },
      { label: "🏗️ Architecture", query: "What's the system architecture?", icon: "arch" },
    ],
  },
  {
    name: "architecture",
    patterns: ["architecture", "system design", "structure", "how it works", "components"],
    response: "**System Architecture** 🏗️\n\n```\nUser Request → Interface UI → AI Module → Server API → Database\n                    ↓\n           🧠 Intelligent Processing\n                    ↓\n            Personalized Response\n```\n\n**Components:**\n• **Interface** - React/Next.js frontend\n• **AI Module** - NLP chatbot & recommendations\n• **Server** - Node.js/Python API\n• **Database** - User data, projects, chat logs",
    followUp: [
      { label: "🤖 AI Module", query: "How does the AI work?", icon: "ai" },
      { label: "💻 Frontend", query: "What frontend tech?", icon: "frontend" },
    ],
  },
  {
    name: "results",
    patterns: ["result", "outcome", "achievement", "impact", "success", "performance"],
    response: "**Our Results** 📊\n\n**01. Improved Engagement** 📈\nSignificantly increased user interaction and session duration\n\n**02. Faster Response Time** ⚡\nAI-driven responses reduced reply latency dramatically\n\n**03. Higher Satisfaction** ⭐\nMeasurably higher client satisfaction scores\n\n**04. More Opportunities** 💼\nAI-enhanced skills attracted premium clients and projects",
    followUp: [
      { label: "✅ Advantages", query: "What are the advantages?", icon: "pros" },
      { label: "📝 Conclusion", query: "What's your conclusion?", icon: "conclusion" },
    ],
  },
  {
    name: "advantages",
    patterns: ["advantage", "benefit", "pro", "positive", "good thing", "strength"],
    response: "**Key Advantages** ✅\n\n• 🧠 **Intelligent Interaction** - Context-aware, meaningful responses\n• ⚡ **Faster Communication** - Automated responses, streamlined workflows\n• 🎯 **Personalized Experience** - Unique experiences based on behavior\n• 💪 **Strong Digital Identity** - Compelling presence in competitive spaces\n• 🔄 **Increased Engagement** - Dynamic interactions encourage return visits",
    followUp: [
      { label: "⚠️ Challenges", query: "What are the disadvantages?", icon: "cons" },
      { label: "📊 Results", query: "What results did you achieve?", icon: "results" },
    ],
  },
  {
    name: "disadvantages",
    patterns: ["disadvantage", "drawback", "con", "negative", "challenge", "limitation", "weakness"],
    response: "**Challenges & Considerations** ⚠️\n\n• 📚 **Requires AI Knowledge** - ML concepts and integration techniques needed\n• 🔄 **Continuous Updates** - Models need regular maintenance\n• 🔧 **System Complexity** - Increased development and maintenance\n• 📊 **Data Dependency** - AI performance tied to data quality\n\nDespite these challenges, the benefits far outweigh the drawbacks!",
    followUp: [
      { label: "✅ Advantages", query: "What are the advantages?", icon: "pros" },
      { label: "💡 Solution", query: "How did you overcome these?", icon: "solution" },
    ],
  },
  {
    name: "freelancers_uxi",
    patterns: ["freelancer", "uxi", "team", "who", "developers", "designers"],
    response: "**UXI Team - Our Freelancers** 👥\n\nWe're a professional UI/UX and web development team dedicated to creating stunning digital experiences.\n\n**What We Do:**\n• 🎨 UI/UX Design & Research\n• 💻 Full-Stack Web Development\n• 🤖 AI Integration\n• 📱 Mobile Development\n\n**Our Approach:**\n• Modern design principles\n• Cutting-edge technologies\n• Client-focused solutions",
    links: [{ text: "Visit UXI Team", url: "https://uxitech.in" }],
    followUp: [
      { label: "🎯 Services", query: "What services do you offer?", icon: "services" },
      { label: "💼 Hire Us", query: "How can I work with you?", icon: "hire" },
    ],
  },
  {
    name: "services_info",
    patterns: ["service", "offer", "provide", "do you do", "what can you", "help with"],
    response: "**Our Services** 🎯\n\n**🎨 Design Services**\n• UI/UX Design & Research\n• Brand Identity & Guidelines\n• Prototype & Wireframing\n\n**💻 Development Services**\n• Full-Stack Web Development\n• Mobile App Development\n• API Development & Integration\n\n**🤖 AI Services**\n• Custom AI/ML Solutions\n• Chatbot Development\n• Data Analytics & Insights\n\n**☁️ Other Services**\n• Cloud Architecture\n• DevOps & CI/CD\n• Technical Consulting",
    followUp: [
      { label: "💰 Pricing", query: "What are your rates?", icon: "pricing" },
      { label: "📞 Contact", query: "How to contact you?", icon: "contact" },
    ],
  },
  {
    name: "skills_info",
    patterns: ["skill", "technology", "tech", "stack", "language", "framework", "tool", "expertise", "capability"],
    response: "**Our Tech Stack** 🛠️\n\n**Frontend:**\n• HTML5, CSS3, JavaScript, TypeScript\n• React.js, Next.js, Vue.js\n• Tailwind CSS, Framer Motion\n\n**Backend & AI:**\n• Node.js, Python, Express\n• TensorFlow, PyTorch, NLP\n• MongoDB, PostgreSQL, Firebase\n\n**Design & Tools:**\n• Figma, Adobe XD\n• Docker, Git, CI/CD\n• Responsive & Mobile-First Design",
    followUp: [
      { label: "🤖 AI Capabilities", query: "Tell me about your AI work", icon: "ai" },
      { label: "🎨 Design Process", query: "How do you approach design?", icon: "design" },
    ],
  },
  {
    name: "ai_capabilities",
    patterns: ["ai", "artificial intelligence", "machine learning", "ml", "deep learning", "neural", "model", "nlp", "chatbot"],
    response: "**AI Integration Features** 🤖\n\n**💬 AI Chatbot (That's me!)**\n• NLP-powered instant responses\n• 24/7 availability\n• Context-aware conversations\n\n**🎯 Recommendation System**\n• Behavior-based content surfacing\n• Personalized portfolio highlights\n\n**⚡ Automated Query Handling**\n• Smart categorization\n• Instant response routing\n\n**🧠 Intelligent Personalization**\n• Dynamic content adaptation\n• Industry-specific showcasing",
    followUp: [
      { label: "🔧 How It Works", query: "How does the AI chatbot work?", icon: "how" },
      { label: "📊 Results", query: "What results did AI achieve?", icon: "results" },
    ],
  },
  {
    name: "contact_info",
    patterns: ["contact", "reach", "email", "phone", "connect", "get in touch", "hire", "collaborate", "work with"],
    response: "**Let's Connect!** 📫\n\n**🌐 Website:** uxitech.in\n\n**💼 Services:**\n• UI/UX Design\n• Web Development\n• AI Solutions\n\nWe'd love to hear about your project! Reach out to discuss how we can bring your vision to life.\n\n**🎓 Academic Project:**\nMIC College of Technology\nAIML Branch",
    links: [
      { text: "Visit UXI Tech", url: "https://uxitech.in" },
    ],
    followUp: [
      { label: "💰 Pricing", query: "What are your rates?", icon: "pricing" },
      { label: "⏱️ Availability", query: "Are you available?", icon: "availability" },
    ],
  },
  {
    name: "pricing_info",
    patterns: ["price", "cost", "rate", "charge", "fee", "budget", "quote", "estimate", "how much"],
    response: "**Flexible Pricing** 💰\n\nWe offer multiple engagement models:\n\n• **Hourly Rates** - For ongoing work\n• **Fixed Project Pricing** - For defined scope\n• **Retainer Packages** - For long-term partnerships\n\nEvery project is unique! We provide custom quotes based on:\n• Requirements complexity\n• Timeline needs\n• Feature scope\n\nLet's discuss your specific needs!",
    links: [{ text: "Get a Quote", url: "https://uxitech.in" }],
    followUp: [
      { label: "📞 Contact Us", query: "How to contact you?", icon: "contact" },
      { label: "⏱️ Timeline", query: "What's your typical timeline?", icon: "timeline" },
    ],
  },
  {
    name: "availability",
    patterns: ["available", "availability", "free", "capacity", "when can you start", "timeline", "how long"],
    response: "**Availability & Timelines** ✅\n\nWe're currently accepting new projects!\n\n**Typical Timelines:**\n• 🚀 **Small projects:** 1-2 weeks\n• 📦 **Medium projects:** 2-6 weeks\n• 🏗️ **Large projects:** 6+ weeks\n\nWe can often accommodate urgent requests. Let's discuss your specific timeline needs!",
    followUp: [
      { label: "📝 Start Project", query: "I want to start a project", icon: "project" },
      { label: "💬 Let's Talk", query: "How to contact you?", icon: "contact" },
    ],
  },
  {
    name: "college_info",
    patterns: ["college", "mic", "university", "school", "aiml", "branch", "student", "academic"],
    response: "**Academic Project** 🎓\n\n**Institution:** MIC College of Technology\n**Branch:** Artificial Intelligence & Machine Learning (AIML)\n\n**Project:** AI-Powered Portfolio Website for Freelancers\n\n**Focus Areas:**\n• 🤖 AI/ML Integration\n• 💻 Modern Web Development\n• 🎯 User Experience Design\n• 📊 Data-Driven Solutions\n\nThis project demonstrates the fusion of AI with practical web development!",
    followUp: [
      { label: "🎯 Project Goal", query: "What's the project about?", icon: "about" },
      { label: "📊 Results", query: "What results did you achieve?", icon: "results" },
    ],
  },
  {
    name: "features_info",
    patterns: ["feature", "key feature", "main feature", "functionality", "what does it have"],
    response: "**Key Features** ✨\n\n• 🏠 **Home Section** - Striking hero with profile & CTA\n• 👤 **About Section** - Professional bio & skills\n• 📂 **Project Showcase** - Filterable portfolio gallery\n• 📧 **Contact System** - Integrated forms & social links\n• 🤖 **AI Chatbot** - 24/7 intelligent assistance\n• 📱 **Responsive Design** - Flawless on all devices\n• 🎯 **Smart Recommendations** - Personalized content",
    followUp: [
      { label: "🤖 AI Features", query: "Tell me about AI integration", icon: "ai" },
      { label: "🔧 Tech Stack", query: "What technologies do you use?", icon: "tech" },
    ],
  },
  {
    name: "help",
    patterns: ["help", "assist", "support", "guide", "how to", "what can you do", "commands"],
    response: "**How Can I Help?** 🤝\n\nI'm Nova, your AI assistant! Here's what I can do:\n\n• 📖 **About** - Project overview & goals\n• 🎯 **Services** - What we offer\n• 🔧 **Tech Stack** - Technologies we use\n• 🤖 **AI Features** - How AI powers this platform\n• 📊 **Results** - Our achievements\n• 💼 **Contact** - How to reach us\n• 📋 **Methodology** - Our development process\n\nJust type your question naturally!",
    followUp: [
      { label: "🎯 About Project", query: "Tell me about this project", icon: "about" },
      { label: "💼 Services", query: "What services do you offer?", icon: "services" },
      { label: "📞 Contact", query: "How to contact you?", icon: "contact" },
    ],
  },
  {
    name: "about_bot",
    patterns: ["who are you", "what are you", "your name", "about you", "introduce yourself", "nova", "bot", "assistant"],
    response: "**Hi, I'm Nova!** 🤖✨\n\nI'm the AI assistant for the AI-Powered Freelancer Portfolio.\n\n**My Capabilities:**\n• 💬 Natural Language Processing\n• 🧠 Context-aware conversations\n• 🎯 Smart recommendations\n• ⚡ Instant responses 24/7\n\n**Powered By:**\n• Intent classification\n• Pattern matching with fuzzy logic\n• Dynamic response generation\n\nI'm continuously learning to serve you better!",
  },
  {
    name: "joke",
    patterns: ["joke", "funny", "laugh", "humor", "make me smile", "entertain"],
    response: "Here's a tech joke for you! 😄\n\n**Why do programmers prefer dark mode?**\n\n...\n\nBecause light attracts bugs! 🐛💡\n\n*ba dum tss* 🥁\n\n---\n\n**Another one:**\nWhy do Java developers wear glasses?\n\nBecause they can't C#! 👓\n\nWant to hear more or shall we talk business? 😊",
    followUp: [
      { label: "😂 Another Joke", query: "Tell me another joke", icon: "joke" },
      { label: "🎯 Back to Business", query: "Tell me about your services", icon: "services" },
    ],
  },
  {
    name: "conclusion",
    patterns: ["conclusion", "summary", "wrap up", "final", "takeaway"],
    response: "**Conclusion** 🎯\n\n**✨ Combines AI with Web Development**\nSmart platforms beyond static content\n\n**💬 Improves Communication**\nIntelligent chatbots bridge user-service gaps\n\n**🎨 Enhances User Experience**\nPersonalization keeps users engaged\n\n**📈 Supports Freelancer Growth**\nAI-powered portfolios attract premium clients\n\n---\n\nThe fusion of AI and web development creates powerful digital experiences that transform how freelancers connect with clients!",
  },
];

const QUICK_REPLIES: QuickReply[] = [
  { label: "🎯 Services", query: "What services do you offer?" },
  { label: "🤖 AI Features", query: "Tell me about AI integration" },
  { label: "📊 Results", query: "What results did you achieve?" },
  { label: "📞 Contact", query: "How can I contact you?" },
];

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content: "Hey there! 👋 I'm **Nova**, your AI assistant!\n\nWelcome to the **AI-Powered Freelancer Portfolio** by MIC College AIML Branch.\n\nI can help you explore:\n• 🎯 Our services & solutions\n• 🤖 AI integration features\n• 📊 Project results & methodology\n• 💼 How to work with us\n\nHow can I assist you today?",
  timestamp: new Date(),
};

// Fuzzy matching helper
const calculateSimilarity = (str1: string, str2: string): number => {
  const s1 = str1.toLowerCase();
  const s2 = str2.toLowerCase();
  if (s1 === s2) return 1;
  if (s1.includes(s2) || s2.includes(s1)) return 0.8;
  
  // Simple word overlap scoring
  const words1 = s1.split(/\s+/);
  const words2 = s2.split(/\s+/);
  const matches = words1.filter(w => words2.some(w2 => w2.includes(w) || w.includes(w2)));
  return matches.length / Math.max(words1.length, words2.length);
};

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [currentQuickReplies, setCurrentQuickReplies] = useState<QuickReply[]>(QUICK_REPLIES);
  const [hasUnread, setHasUnread] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const findBestMatch = (userMessage: string): Intent | null => {
    const lowerMessage = userMessage.toLowerCase().trim();
    let bestMatch: Intent | null = null;
    let bestScore = 0;

    for (const intent of KNOWLEDGE_BASE) {
      for (const pattern of intent.patterns) {
        // Direct pattern match
        if (lowerMessage.includes(pattern)) {
          const score = pattern.length / lowerMessage.length + 0.5;
          if (score > bestScore) {
            bestScore = score;
            bestMatch = intent;
          }
        }
        
        // Fuzzy match
        const similarity = calculateSimilarity(lowerMessage, pattern);
        if (similarity > 0.6 && similarity > bestScore) {
          bestScore = similarity;
          bestMatch = intent;
        }
      }
    }

    return bestMatch;
  };

  const getResponse = (userMessage: string): { content: string; links?: { text: string; url: string }[]; followUp?: QuickReply[] } => {
    const intent = findBestMatch(userMessage);
    
    if (intent) {
      return {
        content: intent.response,
        links: intent.links,
        followUp: intent.followUp,
      };
    }

    // Default response with suggestions
    return {
      content: "I'm not quite sure about that, but I'd love to help! 🤔\n\nHere are some things I can tell you about:\n• Our talented team of freelancers\n• Exciting projects we've built\n• Our technical skills & services\n• How to get in touch with us\n\nTry asking about any of these topics!",
      followUp: QUICK_REPLIES,
    };
  };

  const typeWriterEffect = async (text: string, callback: (text: string) => void) => {
    let displayText = "";
    const words = text.split(" ");
    
    for (let i = 0; i < words.length; i++) {
      displayText += (i === 0 ? "" : " ") + words[i];
      callback(displayText);
      await new Promise(resolve => setTimeout(resolve, 30));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = { role: "user", content: input.trim(), timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    setShowQuickReplies(false);

    // Get response
    const { content, links, followUp } = getResponse(input);

    // Simulate thinking delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));

    // Create initial assistant message
    const assistantMessage: Message = { 
      role: "assistant", 
      content: "",
      timestamp: new Date(),
      links,
    };
    
    setMessages((prev) => [...prev, assistantMessage]);

    // Typewriter effect
    await typeWriterEffect(content, (text) => {
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { ...assistantMessage, content: text };
        return newMessages;
      });
    });

    setIsTyping(false);
    
    // Update quick replies based on context
    if (followUp && followUp.length > 0) {
      setCurrentQuickReplies(followUp);
    } else {
      setCurrentQuickReplies(QUICK_REPLIES);
    }
    setShowQuickReplies(true);

    // Set unread if chat is closed
    if (!isOpen) {
      setHasUnread(true);
    }
  };

  const handleQuickReply = (query: string) => {
    setInput(query);
    setTimeout(() => {
      const form = document.getElementById("chat-form") as HTMLFormElement;
      if (form) form.requestSubmit();
    }, 100);
  };

  const clearChat = () => {
    setMessages([{
      ...INITIAL_MESSAGE,
      timestamp: new Date(),
    }]);
    setCurrentQuickReplies(QUICK_REPLIES);
    setShowQuickReplies(true);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const renderMessageContent = (content: string) => {
    // Parse bold text and newlines
    const parts = content.split(/(\*\*.*?\*\*|\n)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="font-semibold text-purple-300">{part.slice(2, -2)}</strong>;
      }
      if (part === "\n") {
        return <br key={index} />;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg z-50 hover:scale-110 transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </motion.svg>
          )}
        </AnimatePresence>
        
        {/* Unread indicator */}
        {hasUnread && !isOpen && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
          >
            <span className="w-2 h-2 bg-red-500 rounded-full animate-ping absolute"></span>
          </motion.span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 w-[340px] sm:w-[400px] h-[550px] bg-[#0a0a1a]/95 backdrop-blur-xl border border-[#2A0E61] rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-cyan-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Nova AI</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    <p className="text-purple-100 text-xs">Online • Ready to help</p>
                  </div>
                </div>
              </div>
              <button
                onClick={clearChat}
                className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
                title="Clear chat"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] ${message.role === "assistant" ? "flex gap-2" : ""}`}>
                    {message.role === "assistant" && (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-xs">🤖</span>
                      </div>
                    )}
                    <div>
                      <div
                        className={`p-3 rounded-2xl ${
                          message.role === "user"
                            ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-br-md"
                            : "bg-[#1a1a2e] text-gray-200 border border-[#2A0E61] rounded-bl-md"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{renderMessageContent(message.content)}</p>
                        
                        {/* Links */}
                        {message.links && message.links.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {message.links.map((link, linkIndex) => (
                              <a
                                key={linkIndex}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 px-3 py-1.5 rounded-full transition-colors"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                {link.text}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                      <p className={`text-[10px] text-gray-500 mt-1 ${message.role === "user" ? "text-right" : "text-left"}`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {/* Conversation Starters - Show only at start */}
              {messages.length === 1 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4"
                >
                  <p className="text-xs text-gray-500 mb-3 text-center">Quick Start</p>
                  <div className="grid grid-cols-2 gap-2">
                    {CONVERSATION_STARTERS.map((starter, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        onClick={() => handleQuickReply(starter.query)}
                        className="flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 hover:from-purple-500/20 hover:to-cyan-500/20 border border-[#2A0E61] hover:border-purple-500/50 rounded-xl p-3 text-left transition-all group"
                      >
                        <span className="text-lg group-hover:scale-110 transition-transform">{starter.icon}</span>
                        <span className="text-xs text-gray-300 group-hover:text-white transition-colors">{starter.text}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Typing indicator */}
              {isTyping && messages[messages.length - 1]?.content === "" && (
                <div className="flex justify-start">
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs">🤖</span>
                    </div>
                    <div className="bg-[#1a1a2e] text-gray-200 border border-[#2A0E61] p-3 rounded-2xl rounded-bl-md">
                      <div className="flex space-x-1.5">
                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <AnimatePresence>
              {showQuickReplies && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-2"
                >
                  <div className="flex flex-wrap gap-2">
                    {currentQuickReplies.map((reply, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleQuickReply(reply.query)}
                        className="text-xs bg-[#1a1a2e] hover:bg-[#2a2a4e] border border-[#2A0E61] hover:border-purple-500 text-gray-300 hover:text-white px-3 py-1.5 rounded-full transition-all"
                      >
                        {reply.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <form id="chat-form" onSubmit={handleSubmit} className="p-4 border-t border-[#2A0E61] bg-[#0a0a1a]/50">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  disabled={isTyping}
                  className="flex-1 bg-[#1a1a2e] border border-[#2A0E61] rounded-full px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all disabled:opacity-50 placeholder:text-gray-500"
                />
                <motion.button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white p-2.5 rounded-full hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 text-center">
                Powered by NLP • MIC College AIML ✨
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
