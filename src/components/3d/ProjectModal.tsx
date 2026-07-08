import { useEffect, useState } from "react";
import { projects } from "./ProjectData";

interface ProjectModalProps {
  currentSection: number;
}

// Plain DOM component — render this ONCE as a sibling of <Canvas>, not inside
// it. It listens for the "openProjectModal" event a project card dispatches
// on click, and renders as ordinary React DOM — no portal required, since
// it's already outside the react-three-fiber render tree.
export default function ProjectModal({ currentSection }: ProjectModalProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const index = (e as CustomEvent<number>).detail;
      setSelectedIndex(index);
    };
    window.addEventListener("openProjectModal", handler);
    return () => window.removeEventListener("openProjectModal", handler);
  }, []);

  // Auto-close if the user scrolls away from the projects section
  useEffect(() => {
    if (currentSection !== 3) setSelectedIndex(null);
  }, [currentSection]);

  // Flag the body so the CameraController's wheel/touch handlers skip
  // section navigation while the modal is open, allowing the modal's
  // internal scroll to work normally.
  useEffect(() => {
    const isOpen = selectedIndex !== null && currentSection === 3;
    if (isOpen) {
      document.body.dataset.modalOpen = "true";
    } else {
      delete document.body.dataset.modalOpen;
    }
    return () => {
      delete document.body.dataset.modalOpen;
    };
  }, [selectedIndex, currentSection]);

  if (selectedIndex === null || currentSection !== 3) return null;
  const active = projects[selectedIndex];


  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-2 sm:p-4"
      style={{ background: "hsl(220 30% 4% / 0.75)", backdropFilter: "blur(4px)", zIndex: 10000 }}
      onClick={() => setSelectedIndex(null)}
    >
      <div
        className="glass-surface rounded-2xl p-4 sm:p-6 md:p-8 w-full max-w-4xl max-h-[90vh] sm:max-h-[85vh] overflow-y-auto"
        style={{
          border: "1px solid hsl(190 100% 50% / 0.3)",
          boxShadow: "0 0 60px hsl(190 100% 50% / 0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: title, role, tech pills, links */}
        <div className="flex justify-between items-start mb-2 gap-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold" style={{ color: "hsl(190 100% 50%)" }}>
            {active.title}
          </h2>
          <button
            onClick={() => setSelectedIndex(null)}
            className="text-xl px-2 hover:scale-110 transition-transform shrink-0"
            style={{ color: "hsl(220 10% 50%)" }}
          >
            ✕
          </button>
        </div>

        <p className="font-mono-alt text-xs mb-4" style={{ color: "hsl(260 80% 60%)" }}>
          {active.role}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {active.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono-alt text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md"
              style={{ color: "hsl(190 100% 50%)", border: "1px solid hsl(190 100% 50% / 0.25)", background: "hsl(190 100% 50% / 0.06)" }}
            >
              {tech}
            </span>
          ))}
        </div>

        {(active.liveUrl || active.githubUrl) && (
          <div className="flex flex-wrap gap-3 mb-6">
            {active.liveUrl && (
              <a
                href={active.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface neon-border px-4 py-2 rounded-lg font-mono-alt text-xs uppercase tracking-widest hover:scale-105 transition-transform"
                style={{ color: "hsl(190 100% 50%)" }}
              >
                Live Demo ↗
              </a>
            )}
            {active.githubUrl && (
              <a
                href={active.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface px-4 py-2 rounded-lg font-mono-alt text-xs uppercase tracking-widest hover:scale-105 transition-transform"
                style={{ color: "hsl(260 80% 60%)", border: "1px solid hsl(260 80% 60% / 0.3)" }}
              >
                GitHub ↗
              </a>
            )}
          </div>
        )}

        {/* Overview */}
        <p className="font-mono-alt text-sm leading-relaxed mb-6" style={{ color: "hsl(220 10% 65%)" }}>
          {active.overview}
        </p>

        {/* Features vs. Highlights, side by side on wider screens */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <span className="font-mono-alt text-[10px] uppercase tracking-widest" style={{ color: "hsl(190 100% 50%)" }}>
              Key Features
            </span>
            <ul className="mt-2 space-y-2">
              {active.features.map((f) => (
                <li key={f} className="flex gap-2 font-mono-alt text-xs leading-relaxed" style={{ color: "hsl(220 10% 65%)" }}>
                  <span style={{ color: "hsl(190 100% 50%)" }}>▹</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono-alt text-[10px] uppercase tracking-widest" style={{ color: "hsl(260 80% 60%)" }}>
              Technical Highlights
            </span>
            <ul className="mt-2 space-y-2">
              {active.highlights.map((h) => (
                <li key={h} className="flex gap-2 font-mono-alt text-xs leading-relaxed" style={{ color: "hsl(220 10% 65%)" }}>
                  <span style={{ color: "hsl(260 80% 60%)" }}>▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Screenshots */}
        <div>
          <span className="font-mono-alt text-[10px] uppercase tracking-widest" style={{ color: "hsl(190 100% 50%)" }}>
            Screenshots
          </span>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
            {active.images.map((src, i) => (
              <div
                key={src}
                className="relative rounded-lg overflow-hidden aspect-video flex items-center justify-center"
                style={{ border: "1px solid hsl(220 15% 16%)", background: "hsl(220 20% 8%)" }}
              >
                <span
                  className="absolute font-mono-alt text-[9px] uppercase tracking-widest"
                  style={{ color: "hsl(220 10% 40%)" }}
                >
                  Screenshot {i + 1}
                </span>
                <img
                  src={src}
                  alt={`${active.title} screenshot ${i + 1}`}
                  className="relative w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.opacity = "0";
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}