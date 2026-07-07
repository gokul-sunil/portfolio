import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const SECTIONS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

interface UIOverlayProps {
  currentSection: number;
  onNavClick: (index: number) => void;
}

export default function UIOverlay({ currentSection, onNavClick }: UIOverlayProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-base sm:text-xl font-bold text-foreground tracking-wider cursor-pointer"
          onClick={() => onNavClick(0)}
        >
          <span className="text-glow text-primary">GOKUL</span>
          <span className="text-muted-foreground">.DEV</span>
        </motion.div>

        {/* Desktop nav */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex gap-6 lg:gap-8"
        >
          {SECTIONS.map((section, i) => (
            <button
              key={section}
              onClick={() => onNavClick(i)}
              className={`font-mono-alt text-xs uppercase tracking-widest transition-colors duration-300 ${
                currentSection === i
                  ? "text-primary text-glow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {section}
            </button>
          ))}
        </motion.div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`block h-[2px] w-6 bg-primary transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-[2px] w-6 bg-primary transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-6 bg-primary transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden fixed top-[64px] right-4 left-4 pointer-events-auto rounded-xl p-4 flex flex-col gap-3 backdrop-blur-md"
            style={{ background: "hsl(220 30% 6% / 0.9)", border: "1px solid hsl(190 100% 50% / 0.15)" }}
          >
            {SECTIONS.map((section, i) => (
              <button
                key={section}
                onClick={() => {
                  onNavClick(i);
                  setMenuOpen(false);
                }}
                className={`text-left font-mono-alt text-xs uppercase tracking-widest py-2 transition-colors ${
                  currentSection === i ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {String(i + 1).padStart(2, "0")} · {section}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section indicator dots */}
      <div className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 flex flex-col gap-0 pointer-events-auto">
        {SECTIONS.map((name, i) => (
          <button
            key={i}
            onClick={() => onNavClick(i)}
            className="group flex items-center gap-3 py-2 px-2 sm:px-4"
            title={name}
          >
            <span
              className={`hidden sm:inline font-mono-alt text-[10px] uppercase tracking-widest transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 ${
                currentSection === i ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {name}
            </span>
            <span
              className={`block w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-500 ${
                currentSection === i
                  ? "bg-primary scale-150 shadow-[0_0_10px_hsl(190_100%_50%/0.5)]"
                  : "bg-muted-foreground/30 group-hover:bg-muted-foreground/60 group-hover:scale-125"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll hint */}
      <AnimatePresence>
        {currentSection === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="font-mono-alt text-[10px] sm:text-xs text-muted-foreground tracking-widest uppercase">
              Scroll / Swipe
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-8 rounded-full border border-muted-foreground/30 flex items-start justify-center p-1"
            >
              <div className="w-1 h-2 rounded-full bg-primary" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section counter */}
      <motion.div
        key={currentSection}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-4 sm:bottom-8 left-4 sm:left-8 font-mono-alt text-[10px] sm:text-xs text-muted-foreground/50 tracking-widest"
      >
        {String(currentSection + 1).padStart(2, "0")} / {String(SECTIONS.length).padStart(2, "0")}
      </motion.div>
    </div>
  );
}
