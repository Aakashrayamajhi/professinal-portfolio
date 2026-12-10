const lfsVideo = (filename) =>
  `https://media.githubusercontent.com/media/Aakashrayamajhi/professinal-portfolio/main/public/videos/previews/${filename}`;

export const profile = {
  name: "Aakash Rayamajhi",
  role: "Full Stack Software Engineer",
  blurb:
    "I design and build full-stack products from concept to deployment — combining reliable backend systems, polished user experiences, and AI-powered workflows. Currently finishing a CSIT degree while shipping scalable applications across the stack.",
  email: "aakashrayamajhi03@gmail.com",
  phone: "+977 9812972024",
  github: "https://github.com/Aakashrayamajhi",
  githubLabel: "github.com/Aakashrayamajhi",
  linkedin: "https://linkedin.com/in/aakash-rayamajhi-09b41a2a8",
  linkedinLabel: "linkedin.com/in/aakash-rayamajhi",
  leetcode: "https://leetcode.com/aakashrayamajhi",
  leetcodeLabel: "leetcode.com/aakashrayamajhi",
};

export const infoStrip = [
  { label: "Nationality", value: "Nepal" },
  { label: "Field of study", value: "Computer Science & IT" },
  { label: "University", value: "Tribhuvan University" },
  { label: "Graduating", value: "2026" },
];

export const languages = [
  { language: "Nepali", level: "Native", detail: "Mother tongue and primary spoken language" },
  { language: "Hindi", level: "Fluent", detail: "Comfortable in conversation, teamwork, and technical discussion" },
  { language: "English", level: "Fluent", detail: "Strong verbal and written communication for professional work" },
];

export const badges = [
  {
    title: "LeetCode",
    detail: "300+ solved",
    sub: "500+ across platforms",
    tone: "navy",
  },
  {
    title: "Hackathon",
    detail: "Runner-up",
    sub: "National Hackathon",
    tone: "red",
  },
  {
    title: "Nepathon",
    detail: "Advisor",
    sub: "Infra & execution",
    tone: "navy",
  },
  {
    title: "Next up",
    detail: "Always building",
    sub: "Open to new challenges",
    tone: "outline",
  },
];

export const stack = [
  {
    category: "Languages",
    items: ["JavaScript", "Python", "SQL", "C++", "C"],
  },
  {
    category: "Backend & Distributed Systems",
    items: [
      "Microservices",
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "WebRTC",
      "Socket.IO",
      "Webhooks",
      "Apache Kafka",
      "ZooKeeper",
      "Background Workers",
      "Idempotency",
    ],
  },
  {
    category: "Databases, Cloud & DevOps",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Cassandra",
      "Redis",
      "Elasticsearch",
      "AWS",
      "Docker",
      "Kubernetes",
      "Vercel",
    ],
  },
  {
    category: "Frontend, AI & Data",
    items: ["React", "React Native", "Tailwind CSS", "OpenAI APIs", "LangChain", "RAG", "n8n", "Pandas", "Scikit-learn"],
  },
  {
    category: "Monitoring, Testing & Agile",
    items: ["Prometheus", "Grafana", "JMeter", "k6", "Jira", "Agile / Scrum"],
  },
];

export const journey = [
  {
    period: "2019 — 2022",
    title: "Competitive Free Fire In-Game Leader",
    description:
      "Before transitioning into software engineering, served as the In-Game Leader for multiple Free Fire teams and represented Nepal at national and international levels. Won 3-nation, 4-nation, and 7-nation tournaments multiple times, while earning repeated top-three finishes in official competitions across fields of millions of teams. The experience developed strategic decision-making, clear communication, and composure under pressure.",
  },
  {
    period: "2022 — 2026",
    title: "B.Sc. CSIT, NePathya College",
    description:
      "Tribhuvan University. Coursework spanning Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering, Artificial Intelligence, and Computer Architecture.",
  },
  {
    period: "During B.Sc. CSIT",
    title: "National Hackathon Runner-up",
    description:
      "Engineered AI features including speech transcription, automated translation, RAG-based Q&A, and conversational agents.",
  },
  {
    period: "During B.Sc. CSIT",
    title: "Nepathon Advisor",
    description:
      "Supported technical execution and infrastructure planning for a national hackathon, assisting participant engineering teams.",
  },
  {
    period: "Next chapter",
    title: "UPGRADING...",
    description:
      "Always building, learning, and preparing for what comes next.",
  },
];

export const projects = [
  {
    slug: "skysearch",
    name: "SkySearch",
    tagline: "A personal search engine with a distributed pipeline.",
    description:
      "A 3-stage search pipeline (crawl, index, rank) split into independently scalable microservices, with Kafka decoupling each stage and a hybrid BM25 + PageRank ranking model for sub-second relevance scoring.",
    bullets: [
      "3-stage pipeline split into independently scalable microservices",
      "2-stage de-duplication using URL normalization + in-memory Redis",
      "Kafka queues decouple crawler, indexer, and ranker for fault isolation",
      "Hybrid BM25 + PageRank relevance scoring",
      "Elasticsearch + background workers for fast async retrieval",
    ],
    tech: ["JavaScript", "Node.js", "Express", "React", "Kafka", "Elasticsearch", "Redis", "PostgreSQL", "Docker"],
    video: lfsVideo("skysearch.mp4"),
    link: "https://github.com/Aakashrayamajhi",
    tone: "navy",
  },
  {
    slug: "e-mistiri",
    name: "e-Mistiri",
    tagline: "A microservices platform for vehicle servicing and garage discovery.",
    description:
      "An independently deployable microservices platform using geohashing and spatial indexes for fast garage discovery, with distributed locks and circuit breakers keeping bookings consistent under load.",
    bullets: [
      "Independently deployable microservices with isolated data stores",
      "Geohashing + PostgreSQL spatial indexes for fast garage discovery",
      "Elasticsearch for location search, PostgreSQL for relational data",
      "Redis + ZooKeeper distributed locks eliminate booking race conditions",
      "Circuit breakers, async queues, and reverse-proxy routing for resiliency",
    ],
    tech: ["JavaScript", "Node.js", "Express", "React", "MongoDB", "PostgreSQL", "Elasticsearch", "ZooKeeper", "Docker"],
    video: "/videos/e-mistiri.mp4",
    link: "https://github.com/Aakashrayamajhi",
    tone: "red",
  },
  {
    slug: "content-identity-system",
    name: "TraceMark",
    tagline: "A dependency-free prototype for detecting image reuse.",
    description:
      "A plain Node.js content provenance system built with a focus on protecting creators and businesses from the roughly $50 billion digital piracy problem by detecting exact and modified image reuse.",
    bullets: [
      "LSB watermarking repeated across pixels for resilient exact-match detection",
      "8x8 average-hash comparison recognizes resized and recompressed images",
      "AES-256-GCM metadata encryption with a JSON registry and detection history",
      "Shared CLI and local web server workflows for registration and detection",
    ],
    tech: ["Node.js", "Cryptography", "Steganography", "Perceptual Hashing", "PNG", "REST APIs", "System Design"],
    video: lfsVideo("tracemark.mp4"),
    link: "https://github.com/Aakashrayamajhi",
    tone: "navy",
  },
  {
    slug: "mail-manager",
    name: "Mail-Manager",
    tagline: "AI Email Management & Outreach",
    description:
      "A multi-user MERN SaaS for managing private email outreach workspaces. Each user connects their own mail accounts and supplies their own Gemini and Google OAuth credentials, with real MongoDB-backed APIs, Gmail API and SMTP/IMAP sending and sync, signed QStash jobs, and a backend worker for automatic outreach.",
    bullets: [
      "Multi-user MERN SaaS with encrypted credential storage and isolated workspaces",
      "Gmail OAuth + Gmail API and SMTP/IMAP (Nodemailer, ImapFlow) sending and sync",
      "Gemini-powered contact extraction from bulk text and website imports",
      "Persistent outreach queue with atomic claims, unique job IDs, and per-account daily caps",
      "Signed QStash jobs for scheduled/manual sends and due-job recovery",
      "Dashboard with message history, reply classification, and usage analytics",
    ],
    tech: ["React", "Vite", "Tailwind", "Express", "Node.js", "MongoDB", "Mongoose", "Gemini", "Gmail API", "QStash", "Nodemailer", "ImapFlow"],
    video: lfsVideo("mail-manager.mp4"),
    link: "https://github.com/Aakashrayamajhi",
    tone: "navy",
  },
  {
    slug: "restaurant-os",
    name: "Restaurant OS",
    tagline: "A multi-tenant restaurant operations platform.",
    description:
      "A MERN operations starter that keeps restaurant and branch data isolated. Staff can open table sessions, guests order through QR menus with server-calculated pricing and staff approval, and Socket.IO keeps the kitchen workflow current. It also includes private visit feedback and transaction-safe bill settlement; real payment gateways and thermal-printer integrations are not implemented yet.",
    bullets: [
      "Tenant- and branch-scoped staff access with role checks",
      "QR guest sessions and server-priced orders verified by staff before kitchen preparation",
      "Live kitchen workflow with conflict-aware status updates and transactional bill settlement",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "Socket.IO", "JWT", "Docker"],
    video: lfsVideo("restaurant-os.mp4"),
    link: "https://github.com/Aakashrayamajhi",
    tone: "red",
  },
];
