import { useState, useCallback, useEffect } from "react";
import Scene from "@/components/3d/Scene";
import UIOverlay from "@/components/UIOverlay";
import SpacecraftCursor from "@/components/SpacecraftCursor";
import ProjectModal from "@/components/3d/ProjectModal";

const Index = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [scrollToSection, setScrollToSection] = useState<number | null>(null);

  const handleSectionChange = useCallback((index: number) => {
    setCurrentSection(index);
  }, []);

  const handleNavClick = useCallback((index: number) => {
    setScrollToSection(index);
    setCurrentSection(index);
    setTimeout(() => setScrollToSection(null), 100);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      handleNavClick(detail);
    };
    window.addEventListener('scrollToSection', handler);
    return () => window.removeEventListener('scrollToSection', handler);
  }, [handleNavClick]);

  return (
    <div className="w-screen h-screen overflow-hidden bg-background depth-grain" style={{ touchAction: "none" }}>
      <Scene onSectionChange={handleSectionChange} scrollToSection={scrollToSection} currentSection={currentSection} />
      <UIOverlay currentSection={currentSection} onNavClick={handleNavClick} />
      <SpacecraftCursor />
      <ProjectModal currentSection={currentSection} />
    </div>
  );
};

export default Index;