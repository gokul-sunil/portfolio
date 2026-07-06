import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import CameraController from "./CameraController";
import Particles from "./Particles";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection from "./ContactSection";
import DepthEnvironment from "./DepthEnvironment";

interface SceneProps {
  onSectionChange?: (index: number) => void;
  scrollToSection?: number | null;
  currentSection: number;
}

export default function Scene({ onSectionChange, scrollToSection, currentSection }: SceneProps) {
  return (
    <Canvas
      className="!fixed inset-0"
      style={{ touchAction: "none" }}
      camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 250 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
      dpr={[1, 1.5]}
      eventSource={typeof document !== "undefined" ? document.getElementById("root")! : undefined}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.08} color="#1a2a4a" />
        <directionalLight position={[5, 10, 5]} intensity={0.3} color="#aabbdd" />
        <fog attach="fog" args={["#030610", 10, 100]} />
        <color attach="background" args={["#030610"]} />

        <CameraController onSectionChange={onSectionChange} scrollToSection={scrollToSection} />
        <Particles count={2000} />
        <DepthEnvironment />

        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection currentSection={currentSection} />
        <ExperienceSection />
        <ContactSection currentSection={currentSection} />
      </Suspense>
    </Canvas>
  );
}
