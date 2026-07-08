import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";

const Scene = lazy(() => import("@/components/3d/Scene"));
const UIOverlay = lazy(() => import("@/components/UIOverlay"));
const SpacecraftCursor = lazy(() => import("@/components/SpacecraftCursor"));
const ProjectModal = lazy(() => import("@/components/3d/ProjectModal"));
const MobileTabletView = lazy(() => import("@/components/MobileTabletView"));

// Desktop keeps the original 3D experience; below 1024px we swap in a
// page-by-page mobile/tablet UI with a bottom navbar, transition loader,
// and synthesized space audio.
const DESKTOP_MIN = 1024;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gokul S Kumar | Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Gokul S Kumar — MERN Stack Developer building scalable SaaS platforms, microservices, and real-time systems.",
      },
      { property: "og:title", content: "Gokul S Kumar | Full Stack Developer" },
      {
        property: "og:description",
        content:
          "MERN Stack Developer specializing in React, Node.js, MongoDB, microservices, and real-time systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioIndex,
});

function PortfolioIndex() {
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const [scrollToSection, setScrollToSection] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleSectionChange = useCallback((index: number) => {
    setCurrentSection(index);
  }, []);

  const handleNavClick = useCallback((index: number) => {
    setScrollToSection(index);
    setCurrentSection(index);
    setTimeout(() => setScrollToSection(null), 100);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      handleNavClick(detail);
    };
    window.addEventListener("scrollToSection", handler);
    return () => window.removeEventListener("scrollToSection", handler);
  }, [handleNavClick, isDesktop]);

  if (!mounted) {
    return (
      <div className="w-screen h-screen overflow-hidden bg-background">
        <LoadingFallback />
      </div>
    );
  }

  if (!isDesktop) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <MobileTabletView />
      </Suspense>
    );
  }

  return (
    <div
      className="w-screen h-screen overflow-hidden bg-background depth-grain"
      style={{ touchAction: "none" }}
    >
      <Suspense fallback={<LoadingFallback />}>
        <Scene
          onSectionChange={handleSectionChange}
          scrollToSection={scrollToSection}
          currentSection={currentSection}
        />
        <UIOverlay currentSection={currentSection} onNavClick={handleNavClick} />
        <SpacecraftCursor />
        <ProjectModal currentSection={currentSection} />
      </Suspense>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-4 bg-background">
      <div className="font-display text-2xl font-bold tracking-wider">
        <span className="text-primary text-glow">GOKUL</span>
        <span className="text-muted-foreground">.DEV</span>
      </div>
      <div className="flex gap-1.5">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span
          className="w-2 h-2 rounded-full bg-primary animate-pulse"
          style={{ animationDelay: "150ms" }}
        />
        <span
          className="w-2 h-2 rounded-full bg-primary animate-pulse"
          style={{ animationDelay: "300ms" }}
        />
      </div>
    </div>
  );
}
