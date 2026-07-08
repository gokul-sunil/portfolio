import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Home, User, Sparkles, FolderKanban, Briefcase, Mail, Volume2, VolumeX, Github, Linkedin } from "lucide-react";
import coderLoader from "@/assets/coder-loader.png";
import { projects } from "@/components/3d/ProjectData";
import { useSpaceAudio } from "@/hooks/use-space-audio";

const SECTIONS = [
  { id: 0, name: "Home", icon: Home },
  { id: 1, name: "About", icon: User },
  { id: 2, name: "Skills", icon: Sparkles },
  { id: 3, name: "Projects", icon: FolderKanban },
  { id: 4, name: "Experience", icon: Briefcase },
  { id: 5, name: "Contact", icon: Mail },
];

const SKILLS = [
  { category: "Frontend", color: "cyan", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", color: "violet", items: ["Node.js", "Express.js", "REST APIs", "Microservices"] },
  { category: "Database", color: "cyan", items: ["MongoDB", "Redis", "Aggregation Pipelines", "Compound Indexing"] },
  { category: "Auth & Security", color: "violet", items: ["JWT", "RBAC", "OTP Auth", "Rate Limiting"] },
  { category: "Real-Time & Payments", color: "cyan", items: ["Socket.io", "WebSockets", "Razorpay", "Stripe"] },
  { category: "DevOps", color: "violet", items: ["Docker Compose", "Vercel", "Render", "Git", "Postman"] },
];

const TIMELINE = [
  {
    title: "MERN Stack Developer",
    subtitle: "Scipy Technologies",
    year: "Jul 2024 – Present",
    description: "Engineering 4+ scalable SaaS apps with microservices architecture",
    color: "cyan",
    highlights: [
      "Architected JWT/RBAC auth across a 9-microservice healthcare platform",
      "Cut API response times ~90% via aggregation tuning & compound indexing",
      "Integrated Razorpay & Stripe payments across multiple SaaS products",
      "Built Socket.io real-time systems for bookings & live alerts",
    ],
  },
  {
    title: "Software Development Intern",
    subtitle: "Scipy Technologies",
    year: "Nov 2023 – Jun 2024",
    description: "Built React components, REST APIs & MongoDB schemas for client projects",
    color: "violet",
    highlights: [
      "Built reusable React.js components across multiple client projects",
      "Debugged production issues & participated in code reviews",
      "Maintained Git version control & supported live deployments",
    ],
  },
];

export default function MobileTabletView() {
  const [section, setSection] = useState(0);
  const [loading, setLoading] = useState(true);
  const { startAmbient, playWhoosh, toggleMute, muted, started } = useSpaceAudio();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  const navigate = useCallback(
    (id: number) => {
      if (id === section || loading) return;
      if (!started) startAmbient();
      playWhoosh();
      setLoading(true);
      setSection(id);
      window.setTimeout(() => setLoading(false), 1500);
    },
    [section, loading, started, startAmbient, playWhoosh]
  );

  return (
    <div className="fixed inset-0 overflow-hidden bg-background text-foreground depth-grain">
      {/* Starry backdrop */}
      <StarBackdrop />

      {/* Audio toggle */}
      <button
        onClick={() => {
          if (!started) startAmbient();
          else toggleMute();
        }}
        className="fixed top-4 right-4 z-40 h-10 w-10 grid place-items-center rounded-full backdrop-blur-md"
        style={{ background: "hsl(220 30% 6% / 0.7)", border: "1px solid hsl(190 100% 50% / 0.25)" }}
        aria-label="Toggle sound"
      >
        {muted || !started ? (
          <VolumeX className="h-4 w-4 text-muted-foreground" />
        ) : (
          <Volume2 className="h-4 w-4 text-primary" />
        )}
      </button>

      {/* Brand */}
      <div className="fixed top-4 left-4 z-40 font-display text-sm font-bold tracking-wider">
        <span className="text-glow" style={{ color: "hsl(190 100% 50%)" }}>GOKUL</span>
        <span className="text-muted-foreground">.DEV</span>
      </div>

      {/* Page content */}
      <div className="absolute inset-0 pt-16 pb-24 overflow-y-auto">
        <AnimatePresence mode="wait">
          {!loading && (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="px-5 sm:px-10 max-w-3xl mx-auto"
            >
              {section === 0 && <HomePage onNav={navigate} />}
              {section === 1 && <AboutPage />}
              {section === 2 && <SkillsPage />}
              {section === 3 && <ProjectsPage />}
              {section === 4 && <ExperiencePage />}
              {section === 5 && <ContactPage />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Loader overlay */}
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      {/* Bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 px-3 pb-3 pt-2 backdrop-blur-xl"
        style={{
          background: "linear-gradient(to top, hsl(220 30% 4% / 0.95), hsl(220 30% 4% / 0.6))",
          borderTop: "1px solid hsl(190 100% 50% / 0.15)",
        }}
      >
        <div className="flex items-center justify-between max-w-lg mx-auto gap-1">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            const active = section === s.id;
            return (
              <button
                key={s.id}
                onClick={() => navigate(s.id)}
                className="flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg transition-all"
                style={{
                  color: active ? "hsl(190 100% 60%)" : "hsl(220 10% 50%)",
                  background: active ? "hsl(190 100% 50% / 0.08)" : "transparent",
                }}
              >
                <Icon
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  style={{ filter: active ? "drop-shadow(0 0 6px hsl(190 100% 50% / 0.7))" : "none" }}
                />
                <span className="font-mono-alt text-[9px] uppercase tracking-wider">{s.name}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function StarBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, hsl(260 80% 30% / 0.25), transparent 60%), radial-gradient(circle at 80% 70%, hsl(190 100% 30% / 0.25), transparent 60%)",
        }}
      />
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            top: `${(i * 37) % 100}%`,
            left: `${(i * 53) % 100}%`,
            width: `${(i % 3) + 1}px`,
            height: `${(i % 3) + 1}px`,
            opacity: 0.3 + ((i % 5) * 0.1),
            animationDelay: `${(i % 7) * 0.3}s`,
            animationDuration: `${2 + (i % 4)}s`,
          }}
        />
      ))}
    </div>
  );
}

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4"
      style={{ background: "hsl(220 30% 4% / 0.96)" }}
    >
      <motion.img
        src={coderLoader}
        alt="Loading"
        width={512}
        height={512}
        className="h-40 w-40 sm:h-56 sm:w-56 object-contain"
        style={{ filter: "drop-shadow(0 0 30px hsl(260 80% 60% / 0.6))" }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="font-mono-alt text-xs uppercase tracking-[0.3em] text-primary">
        <TypingDots />
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-primary"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  const [text, setText] = useState("");
  const full = "compiling.exe";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % (full.length + 1);
      setText(full.slice(0, i));
    }, 80);
    return () => clearInterval(t);
  }, []);
  return <span>{text}<span className="animate-pulse">▍</span></span>;
}

function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="mb-6 text-center">
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-glow" style={{ color: "hsl(190 100% 55%)" }}>
        {children}
      </h2>
      {subtitle && (
        <p className="mt-2 font-mono-alt text-xs sm:text-sm text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}

function GlassCard({ children, accent = "cyan" }: { children: React.ReactNode; accent?: "cyan" | "violet" }) {
  const color = accent === "cyan" ? "190 100% 50%" : "260 80% 60%";
  return (
    <div
      className="rounded-xl p-4 sm:p-5 backdrop-blur-md"
      style={{
        background: "hsl(220 30% 6% / 0.75)",
        border: `1px solid hsl(${color} / 0.2)`,
        boxShadow: `0 0 40px hsl(${color} / 0.05)`,
      }}
    >
      {children}
    </div>
  );
}

function HomePage({ onNav }: { onNav: (i: number) => void }) {
  return (
    <div className="flex flex-col items-center text-center pt-6">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl sm:text-6xl font-bold leading-tight"
      >
        <span className="text-glow" style={{ color: "hsl(190 100% 55%)" }}>Gokul S Kumar</span>
      </motion.h1>
      <p className="mt-3 font-mono-alt text-sm sm:text-base text-muted-foreground">MERN Stack Developer</p>
      <p className="mt-4 font-mono-alt text-[11px] sm:text-xs leading-relaxed max-w-md" style={{ color: "hsl(220 10% 55%)" }}>
        2+ years shipping scalable SaaS platforms across healthcare, fitness, advertising & matrimony — architecting
        microservices, cutting API latency by ~90%, and building secure JWT/RBAC auth, Razorpay & Stripe payments, and
        real-time Socket.io systems.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => onNav(3)}
          className="glass-surface neon-border px-5 py-2.5 rounded-lg font-mono-alt text-[11px] uppercase tracking-widest"
          style={{ color: "hsl(190 100% 55%)" }}
        >
          View Projects
        </button>
        <button
          onClick={() => onNav(5)}
          className="glass-surface px-5 py-2.5 rounded-lg font-mono-alt text-[11px] uppercase tracking-widest"
          style={{ color: "hsl(260 80% 65%)", border: "1px solid hsl(260 80% 60% / 0.35)" }}
        >
          Contact
        </button>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 w-full max-w-sm">
        {[
          { label: "2+", sub: "Years Exp", color: "cyan" as const },
          { label: "4+", sub: "SaaS Projects", color: "violet" as const },
          { label: "~90%", sub: "API Speed-up", color: "cyan" as const },
          { label: "MERN", sub: "Stack Focus", color: "violet" as const },
        ].map((s) => (
          <GlassCard key={s.sub} accent={s.color}>
            <div className="text-center">
              <div
                className="font-display text-2xl font-bold"
                style={{ color: s.color === "cyan" ? "hsl(190 100% 55%)" : "hsl(260 80% 65%)" }}
              >
                {s.label}
              </div>
              <div className="font-mono-alt text-[10px] uppercase tracking-wider text-muted-foreground">{s.sub}</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div>
      <SectionTitle subtitle="An engineer building SaaS platforms across the MERN universe">ABOUT</SectionTitle>
      <div className="space-y-4">
        <GlassCard>
          <h3 className="font-display text-sm font-bold mb-2" style={{ color: "hsl(190 100% 55%)" }}>WHO I AM</h3>
          <p className="font-mono-alt text-xs leading-relaxed" style={{ color: "hsl(220 10% 70%)" }}>
            MERN Stack Developer with 2+ years of experience building scalable SaaS applications, microservices
            architecture, and secure authentication systems across healthcare, fitness, advertising, and matrimony
            platforms.
          </p>
          <p className="font-mono-alt text-[11px] leading-relaxed mt-3" style={{ color: "hsl(220 10% 55%)" }}>
            Focused on performance engineering — cutting API response times by up to 90% through MongoDB optimization,
            and shipping production systems with real-time features and payment integrations.
          </p>
        </GlassCard>
        <GlassCard accent="violet">
          <h3 className="font-display text-sm font-bold mb-2" style={{ color: "hsl(260 80% 65%)" }}>WHAT I DO</h3>
          <ul className="space-y-1.5">
            {[
              "SaaS Platform Development",
              "Microservices Architecture",
              "Secure Auth (JWT / RBAC / OTP)",
              "Real-Time Systems (Socket.io)",
              "Payment Integration (Razorpay/Stripe)",
            ].map((t, i) => (
              <li key={t} className="flex items-center gap-2 font-mono-alt text-xs" style={{ color: "hsl(220 10% 65%)" }}>
                <span style={{ color: i % 2 ? "hsl(260 80% 65%)" : "hsl(190 100% 55%)" }}>◆</span>
                {t}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}

function SkillsPage() {
  return (
    <div>
      <SectionTitle subtitle="Technologies powering my cosmic development journey">SKILLS</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SKILLS.map((s) => (
          <GlassCard key={s.category} accent={s.color as "cyan" | "violet"}>
            <h3
              className="font-display text-sm font-bold mb-3"
              style={{ color: s.color === "cyan" ? "hsl(190 100% 55%)" : "hsl(260 80% 65%)" }}
            >
              {s.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="font-mono-alt text-[10px] px-2 py-1 rounded-md"
                  style={{
                    background: "hsl(220 30% 8% / 0.8)",
                    border: "1px solid hsl(220 15% 20%)",
                    color: "hsl(210 20% 85%)",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function ProjectsPage() {
  return (
    <div>
      <SectionTitle subtitle="Shipped SaaS platforms & production systems">PROJECTS</SectionTitle>
      <div className="space-y-3">
        {projects.map((p, i) => (
          <GlassCard key={p.title} accent={i % 2 ? "violet" : "cyan"}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-foreground truncate">{p.title}</h3>
                <p
                  className="font-mono-alt text-[10px] uppercase tracking-wider mt-0.5"
                  style={{ color: i % 2 ? "hsl(260 80% 65%)" : "hsl(190 100% 55%)" }}
                >
                  {p.role}
                </p>
              </div>
            </div>
            <p className="font-mono-alt text-[11px] leading-relaxed mb-3" style={{ color: "hsl(220 10% 65%)" }}>
              {p.overview}
            </p>
            <ul className="space-y-1 mb-3">
              {p.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-2 font-mono-alt text-[10px]" style={{ color: "hsl(220 10% 55%)" }}>
                  <span style={{ color: "hsl(190 100% 55%)" }}>▹</span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {p.techStack.map((t) => (
                <span
                  key={t}
                  className="font-mono-alt text-[9px] px-2 py-0.5 rounded"
                  style={{
                    background: "hsl(220 30% 8% / 0.8)",
                    border: "1px solid hsl(220 15% 20%)",
                    color: "hsl(210 20% 80%)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function ExperiencePage() {
  return (
    <div>
      <SectionTitle subtitle="My trajectory through the development cosmos">EXPERIENCE</SectionTitle>
      <div className="space-y-3">
        {TIMELINE.map((t) => (
          <GlassCard key={t.year} accent={t.color as "cyan" | "violet"}>
            <div className="mb-2">
              <div
                className="font-mono-alt text-[10px] uppercase tracking-widest"
                style={{ color: t.color === "cyan" ? "hsl(190 100% 55%)" : "hsl(260 80% 65%)" }}
              >
                {t.year}
              </div>
              <h3 className="font-display text-base font-bold text-foreground mt-1">{t.title}</h3>
              <p className="font-mono-alt text-[11px]" style={{ color: t.color === "cyan" ? "hsl(190 100% 55%)" : "hsl(260 80% 65%)" }}>
                {t.subtitle}
              </p>
            </div>
            <p className="font-mono-alt text-[11px] mb-2" style={{ color: "hsl(220 10% 60%)" }}>{t.description}</p>
            <ul className="space-y-1">
              {t.highlights.map((h) => (
                <li key={h} className="flex gap-2 font-mono-alt text-[10px]" style={{ color: "hsl(220 10% 55%)" }}>
                  <span style={{ color: t.color === "cyan" ? "hsl(190 100% 55%)" : "hsl(260 80% 65%)" }}>▹</span>
                  {h}
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div>
      <SectionTitle subtitle="Ready to create something extraordinary? Let's build the future together.">
        LET'S CONNECT
      </SectionTitle>
      <GlassCard>
        <h3 className="font-display text-sm font-bold mb-4 text-center" style={{ color: "hsl(190 100% 55%)" }}>
          ✦ Send a Transmission ✦
        </h3>
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2.5 rounded-lg font-mono-alt text-xs outline-none"
            style={{ background: "hsl(220 20% 6% / 0.9)", border: "1px solid hsl(220 15% 16%)", color: "hsl(210 20% 92%)" }}
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-2.5 rounded-lg font-mono-alt text-xs outline-none"
            style={{ background: "hsl(220 20% 6% / 0.9)", border: "1px solid hsl(220 15% 16%)", color: "hsl(210 20% 92%)" }}
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full px-4 py-2.5 rounded-lg font-mono-alt text-xs outline-none resize-none"
            style={{ background: "hsl(220 20% 6% / 0.9)", border: "1px solid hsl(220 15% 16%)", color: "hsl(210 20% 92%)" }}
          />
          <button
            type="submit"
            className="w-full neon-border glass-surface py-2.5 rounded-lg font-mono-alt text-xs uppercase tracking-widest"
            style={{ color: "hsl(190 100% 55%)" }}
          >
            Launch Message
          </button>
        </form>
      </GlassCard>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href="mailto:gokulskumar2015@gmail.com"
          className="rounded-lg p-3 text-center backdrop-blur-md"
          style={{ background: "hsl(220 30% 6% / 0.75)", border: "1px solid hsl(190 100% 50% / 0.25)" }}
        >
          <div className="font-mono-alt text-[10px] uppercase tracking-widest" style={{ color: "hsl(190 100% 55%)" }}>✉ Email</div>
          <div className="font-mono-alt text-xs mt-1 text-foreground">gokulskumar2015@gmail.com</div>
        </a>
        <a
          href="tel:+919567951490"
          className="rounded-lg p-3 text-center backdrop-blur-md"
          style={{ background: "hsl(220 30% 6% / 0.75)", border: "1px solid hsl(260 80% 60% / 0.25)" }}
        >
          <div className="font-mono-alt text-[10px] uppercase tracking-widest" style={{ color: "hsl(260 80% 65%)" }}>✆ Phone</div>
          <div className="font-mono-alt text-xs mt-1 text-foreground">+91 9567951490</div>
        </a>
      </div>
      <div className="mt-4 flex gap-4 justify-center">
        <a
          href="https://github.com/gokul-sunil"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-mono-alt text-xs uppercase tracking-widest"
          style={{ color: "hsl(190 100% 55%)" }}
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/gokulskumar/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-mono-alt text-xs uppercase tracking-widest"
          style={{ color: "hsl(260 80% 65%)" }}
        >
          <Linkedin className="h-4 w-4" /> LinkedIn
        </a>
      </div>
    </div>
  );
}
