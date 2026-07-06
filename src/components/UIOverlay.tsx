import { motion, AnimatePresence } from "framer-motion";

const SECTIONS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

interface UIOverlayProps {
  currentSection: number;
  onNavClick: (index: number) => void;
}

export default function UIOverlay({ currentSection, onNavClick }: UIOverlayProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-xl font-bold text-foreground tracking-wider"
          onClick={() => onNavClick(0)}
        >
          <span className="text-glow text-primary">GOKUL</span>
          <span className="text-muted-foreground">.DEV</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex gap-8"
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
      </nav>

      {/* Section indicator dots - larger hit area */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-0 pointer-events-auto">
        {SECTIONS.map((name, i) => (
          <button
            key={i}
            onClick={() => onNavClick(i)}
            className="group flex items-center gap-3 py-2 px-4"
            title={name}
          >
            <span className={`font-mono-alt text-[10px] uppercase tracking-widest transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 ${
              currentSection === i ? "text-primary" : "text-muted-foreground"
            }`}>
              {name}
            </span>
            <span
              className={`block w-2.5 h-2.5 rounded-full transition-all duration-500 ${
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
            className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="font-mono-alt text-xs text-muted-foreground tracking-widest uppercase">
              Scroll to explore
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
        className="fixed bottom-8 left-8 font-mono-alt text-xs text-muted-foreground/50 tracking-widest"
      >
        {String(currentSection + 1).padStart(2, "0")} / {String(SECTIONS.length).padStart(2, "0")}
      </motion.div>
    </div>
  );
}
