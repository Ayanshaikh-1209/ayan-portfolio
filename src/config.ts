// Central configuration for the portfolio - strictly authentic information only

export interface Project {
  id: string;
  title: string;
  category: "AI & ML" | "GenAI & Agents" | "Systems & Tools";
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  features?: string[];
  github: string | null;
  demo: string | null;
}

export const PERSONAL = {
  fullName: "Ayan Shaikh",
  displayName: "AYAN SHAIKH",
  profession: "AI/ML Engineer | GenAI & LLM Developer",
  headline: "Building Intelligent Systems. Shaping The Future With AI.",
  intro:
    "I'm Ayan Shaikh, a Computer Science and Engineering student passionate about Software Development, Artificial Intelligence, and Generative AI. I enjoy building practical projects, exploring emerging technologies, and solving real-world technical problems. My current focus includes Large Language Models, RAG, Multi-Agent Systems, and AI-powered applications. Through hands-on projects, teamwork, and continuous learning, I'm working towards becoming a skilled AI and technology professional who builds meaningful and impactful products.",
  introParagraphs: [
    "I'm Ayan Shaikh, a Computer Science and Engineering student passionate about Software Development, Artificial Intelligence, and Generative AI.",
    "I enjoy building practical projects, exploring emerging technologies, and solving real-world technical problems. My current focus includes Large Language Models, RAG, Multi-Agent Systems, and AI-powered applications.",
    "Through hands-on projects, teamwork, and continuous learning, I'm working towards becoming a skilled AI and technology professional who builds meaningful and impactful products.",
  ],
  availability: "Open to Internships, Remote Opportunities & Collaborations",
  location: "Solapur, Maharashtra, India",
  interests: [
    "Software Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Large Language Models",
    "RAG",
    "Multi-Agent Systems",
  ],
  qualities: [
    "Responsible and hardworking",
    "Quick learner with a passion for problem-solving",
    "Teamwork and leadership experience through college activities and team projects",
    "Continuous learner committed to engineering quality",
  ],
  careerGoals: {
    shortTerm: "Build strong technical skills and gain industry experience through internships.",
    longTerm: "Become a skilled AI and technology professional who builds impactful products and leads teams.",
  },
};

export const SOCIALS = {
  github: "https://github.com/Ayanshaikh-1209",
};

export const PROJECT_CATEGORIES = [
  "All",
  "AI & ML",
  "GenAI & Agents",
  "Systems & Tools",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECTS: Project[] = [
  {
    id: "b2k-ai",
    title: "B2K AI — Multi-Agent AI Assistant",
    category: "GenAI & Agents",
    description:
      "A multi-agent AI assistant project exploring LLM-based workflows and intelligent task execution.",
    problem:
      "Single-prompt language models struggle with complex multi-step reasoning, contextual research, tool execution, and structured state management.",
    solution:
      "Engineered a modular multi-agent workflow where specialized agent roles collaborate to decompose tasks, retrieve relevant context, and execute intelligent multi-step developer workflows.",
    techStack: ["Python", "Large Language Models", "Multi-Agent Systems", "Prompt Engineering"],
    features: [
      "Multi-agent AI assistant architecture with role specialization",
      "LLM-based task decomposition and coordination",
      "Intelligent task execution with context retention",
    ],
    github: "https://github.com/Ayanshaikh-1209/multi-agent-ai-assistant",
    demo: null,
  },
  {
    id: "autonomous-digital-twin",
    title: "Autonomous Infrastructure Digital Twin",
    category: "AI & ML",
    description:
      "AI-powered infrastructure monitoring and simulation system designed to monitor server health, CPU utilization, temperature, storage, and infrastructure risks.",
    problem:
      "Modern compute infrastructure requires proactive monitoring and predictive simulation to foresee thermal degradation, memory exhaustion, and cascading cluster failures before outages occur.",
    solution:
      "Built a digital twin simulation concept that tracks server metrics in real time, models dependency graphs, simulates failover scenarios, and visualizes load balancing and recovery strategies.",
    techStack: ["Python", "Simulation Modeling", "System Telemetry", "Data Visualization"],
    features: [
      "Real-time infrastructure health and CPU monitoring",
      "Server failure simulation and anomaly risk prediction",
      "Dependency graph visualization across service tiers",
      "Load balancing and automated recovery concepts",
    ],
    github: null,
    demo: null,
  },
  {
    id: "threx-ai",
    title: "Threx AI — Threat Detection",
    category: "AI & ML",
    description:
      "AI-based threat detection project with a modern dashboard and backend architecture.",
    problem:
      "Security operations teams deal with high-volume telemetry noise and need automated threat pattern visibility to detect vulnerabilities rapidly.",
    solution:
      "Designed an interactive security dashboard paired with backend analysis pipelines to inspect security metrics, surface threat indicators, and provide real-time alerts.",
    techStack: ["Python", "Machine Learning", "Threat Detection", "REST APIs", "Modern Dashboard"],
    features: [
      "AI-based threat telemetry and pattern analysis",
      "Interactive threat monitoring dashboard with real-time alerts",
      "Modular backend security architecture",
    ],
    github: "https://github.com/Ayanshaikh-1209/SIH26145-CyberThreatDetection",
    demo: null,
  },
  {
    id: "smartstudy-ai",
    title: "SmartStudy AI",
    category: "AI & ML",
    description:
      "AI-assisted learning application with quizzes, timers, scoring, and learning progress features.",
    problem:
      "Independent learners frequently encounter unstructured study schedules and lack interactive feedback loops to validate comprehension.",
    solution:
      "Built a focused study platform incorporating targeted practice modules, automated timers, structured scoring rubrics, and longitudinal learning progress tracking.",
    techStack: ["Python", "AI Workflows", "Interactive UI", "Learning Analytics"],
    features: [
      "AI-assisted learning workflows and study sessions",
      "Interactive quizzes with integrated focus timers",
      "Performance scoring and learning progress analytics",
    ],
    github: null,
    demo: null,
  },
  {
    id: "wireless-file-share",
    title: "Wireless File Sharing App",
    category: "Systems & Tools",
    description:
      "Local Wi-Fi-based file sharing application that enables file transfers between devices using QR codes.",
    problem:
      "Transferring files across heterogeneous operating systems without external internet or third-party cloud uploads is often cumbersome.",
    solution:
      "Developed a local network file transfer utility using QR code device pairing to establish direct high-speed transfers over local Wi-Fi without external internet access.",
    techStack: ["Python", "Networking", "WebSockets / HTTP", "QR Code Generation"],
    features: [
      "Local Wi-Fi file sharing without external internet",
      "Instant QR code-based device pairing",
      "Direct peer-to-peer file transfer pipeline",
    ],
    github: "https://github.com/Ayanshaikh-1209/wireless-file-share-app",
    demo: null,
  },
  {
    id: "leetcode-solutions",
    title: "LeetCode Solutions",
    category: "Systems & Tools",
    description:
      "Repository containing programming problem solutions and practice code.",
    problem:
      "Developing deep mastery in algorithmic problem solving and time-space efficiency requires consistent, deliberate practice.",
    solution:
      "Maintained a structured repository of verified algorithmic solutions covering core data structures, graph traversals, and dynamic programming.",
    techStack: ["Python", "Data Structures", "Algorithms", "Complexity Optimization"],
    features: [
      "Categorized algorithmic solutions across difficulty tiers",
      "Data structures and algorithms practice code",
    ],
    github: "https://github.com/Ayanshaikh-1209/LeetCode-Solution",
    demo: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    id: "ai_ml",
    title: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning Concepts",
      "Model Evaluation",
      "Data Preprocessing",
    ],
  },
  {
    id: "genai_llm",
    title: "Generative AI & LLMs",
    skills: [
      "Large Language Models",
      "RAG (Retrieval-Augmented Generation)",
      "Multi-Agent Systems",
      "Prompt Engineering",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: ["FastAPI", "Flask", "REST APIs", "Python Backends"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    skills: ["React", "JavaScript (ES6+)", "HTML5 & Modern CSS", "Responsive UI"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Cursor", "Postman"],
  },
];

export const EDUCATION = {
  degree: "B.E. Computer Science and Engineering",
  institution: "N.K. Orchid College of Engineering and Technology, Solapur",
  year: "Currently in Third Year",
  location: "Solapur, Maharashtra, India",
  highlights: [
    "Core curriculum in Data Structures, Algorithms, DBMS, Operating Systems & Networks",
    "Active participation in technical team projects, hackathons & college activities",
    "Focus on practical AI/ML engineering, software development & intelligent systems",
  ],
};
