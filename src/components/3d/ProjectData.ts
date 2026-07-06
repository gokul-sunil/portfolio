// Single source of truth for project content — used by both the 3D cards
// (ProjectsSection, inside <Canvas>) and the detail modal (ProjectModal,
// outside <Canvas>).
//
// liveUrl / githubUrl are left blank on purpose — fill in your real links
// per project and the modal will automatically show the buttons; leave
// blank and it just won't render that button.
//
// Images are plain string paths, not bundled `import`s, so nothing breaks
// before the real screenshots exist. Drop files into
// public/projects/<slug>/1.jpg (etc.) and they'll start showing up; until
// then the modal shows a placeholder box instead of a broken image icon.
//
// Denstack, AdEarn, Base Performance, and UK Ezhava Matrimony have
// overview/features/highlights pulled from the resume. Insight and JRP
// Traders aren't on the resume, so theirs stick to what was already known
// about them rather than inventing new metrics or claims.

export interface Project {
  title: string;
  role: string;
  description: string; // short blurb shown on the 3D card
  overview: string; // fuller case-study paragraph for the modal
  features: string[]; // what the product does, for users
  highlights: string[]; // what you engineered / technical achievements
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  images: string[];
  position: [number, number, number];
  rotation: [number, number, number];
}

export const projects: Project[] = [
  {
    title: "Denstack",
    role: "Backend Developer — owned 5 of 9 microservices",
    description: "Dental SaaS platform for clinic management with appointment scheduling and patient records",
    overview:
      "Denstack is a multi-tenant dental SaaS platform built at Scipy Technologies, giving dental clinics a single system to manage patients, appointments, staff, and billing across multiple tenant clinics from one platform.",
    features: [
      "Patient management & digital records",
      "Appointment scheduling for doctors & staff",
      "Multi-tenant clinic administration",
      "Subscription billing per clinic",
      "SEO-optimized, server-rendered patient pages",
    ],
    highlights: [
      "Owned 5 of the platform's 9 backend microservices (Auth, Patient, Doctor, Clinic, Appointments)",
      "Implemented JWT auth, RBAC, and Redis-based OTP verification",
      "Cut average API latency by ~90% through aggregation pipeline tuning, compound indexing & cursor pagination",
      "Eliminated N+1 query patterns via schema redesign",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Redis", "Microservices"],
    liveUrl: "",
    githubUrl: "",
    images: ["/projects/denstack/1.jpg", "/projects/denstack/2.jpg", "/projects/denstack/3.jpg"],
    position: [-3.2, 0.5, 0],
    rotation: [0, 0.15, 0],
  },
  {
    title: "AdEarn",
    role: "Backend Developer — ~70% of backend, solo",
    description: "Ad reward platform where users earn by watching and interacting with advertisements",
    overview:
      "AdEarn rewards users with wallet credit for watching and engaging with ad campaigns. Delivered the majority of the backend independently — from campaign management to wallet operations and payment integration.",
    features: [
      "Ad campaign management",
      "Wallet balance & reward tracking",
      "OTP-verified sign-in",
      "Razorpay wallet recharge",
    ],
    highlights: [
      "Delivered ~70% of backend functionality independently",
      "Built reward distribution & campaign management APIs",
      "Redis-based OTP verification with JWT + RBAC auth",
      "Integrated Razorpay for wallet recharge",
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Redis", "Razorpay"],
    liveUrl: "",
    githubUrl: "",
    images: ["/projects/adearn/1.jpg", "/projects/adearn/2.jpg", "/projects/adearn/3.jpg"],
    position: [0, 1, -2.5],
    rotation: [0, 0, 0],
  },
  {
    title: "Base Performance",
    role: "Solo Backend Developer — full backend ownership",
    description: "Gym & sports court management platform with bookings, memberships and real-time alerts",
    overview:
      "Base Performance is a sports court and gym management platform serving 500+ registered users. Designed and delivered the entire backend solo — covering bookings, memberships, attendance, and billing.",
    features: [
      "Court & facility booking",
      "Membership management",
      "Attendance & trainer tracking",
      "Billing & analytics reporting",
    ],
    highlights: [
      "Designed & delivered the entire backend solo",
      "Serving 500+ registered users",
      "Prevented double-booking with MongoDB transactions & atomic reservation validation",
      "Socket.io notifications for real-time booking confirmations & membership updates",
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Socket.io"],
    liveUrl: "",
    githubUrl: "",
    images: ["/projects/base-performance/1.jpg", "/projects/base-performance/2.jpg", "/projects/base-performance/3.jpg"],
    position: [3.2, 0.3, -1],
    rotation: [0, -0.15, 0],
  },
  {
    title: "UK Ezhava Matrimony",
    role: "Full Stack Contributor",
    description: "Matchmaking platform for 500+ users with partner search, Stripe billing and real-time match alerts",
    overview:
      "A matchmaking platform for 500+ active users. Contributed across both frontend and backend — profile management, partner search, subscription billing, and real-time match notifications.",
    features: [
      "Profile creation & management",
      "Partner search & matching",
      "Subscription billing",
      "Real-time match notifications",
    ],
    highlights: [
      "Contributed to both frontend and backend",
      "Stripe subscription billing integration",
      "Socket.io real-time match notifications",
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Stripe", "Socket.io"],
    liveUrl: "",
    githubUrl: "",
    images: ["/projects/uk-ezhava-matrimony/1.jpg", "/projects/uk-ezhava-matrimony/2.jpg", "/projects/uk-ezhava-matrimony/3.jpg"],
    position: [-2, -2, -1.5],
    rotation: [0, 0.1, 0],
  },
  {
    title: "Insight",
    role: "Full Stack Developer",
    description: "Exam system PWA with real-time analytics, question banks and progress tracking",
    overview:
      "Insight is a Progressive Web App for running exams — combining question banks, live analytics, and progress tracking in an installable, app-like experience.",
    features: [
      "Question bank creation & management",
      "Real-time analytics dashboard",
      "Student progress tracking",
      "Installable PWA experience",
    ],
    highlights: [
      "Built as an installable Progressive Web App",
      "Real-time analytics without page reloads",
    ],
    techStack: ["React", "Express.js", "MongoDB", "PWA"],
    liveUrl: "",
    githubUrl: "",
    images: ["/projects/insight/1.jpg", "/projects/insight/2.jpg", "/projects/insight/3.jpg"],
    position: [0, -2.1, -2],
    rotation: [0, 0, 0],
  },
  {
    title: "JRP Traders",
    role: "Frontend Developer",
    description: "Next.js commercial frontend with product catalog and inquiry management",
    overview:
      "A commercial frontend for a trading business — a browsable product catalog paired with a built-in inquiry flow so customers can reach out about specific products.",
    features: [
      "Browsable, filterable product catalog",
      "Product detail pages",
      "Customer inquiry form",
    ],
    highlights: [
      "Built with Next.js & TypeScript for a fast, responsive experience",
      "Fully responsive Tailwind CSS design",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "",
    images: ["/projects/jrp-traders/1.jpg", "/projects/jrp-traders/2.jpg", "/projects/jrp-traders/3.jpg"],
    position: [2, -2.2, -0.5],
    rotation: [0, -0.1, 0],
  },
];