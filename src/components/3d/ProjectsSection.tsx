import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
import { CosmicDust, StarCluster } from "./SpaceElements";
import { projects } from "./ProjectData";
import { useResponsiveScale } from "@/hooks/use-responsive-scale";

const SECTION_Z = -90;

interface ProjectCardProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  title: string;
  description: string;
  techStack: string;
  index: number;
  onClick: () => void;
}

function ProjectCard({ position, rotation = [0, 0, 0], title, description, techStack, index, onClick }: ProjectCardProps) {
  const meshRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime() + index;
      meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.1;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        rotation[1] + (hovered ? 0.12 : Math.sin(t * 0.3) * 0.04),
        0.05
      );
      const s = hovered ? 1.06 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.08);
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      rotation={rotation}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[3.2, 2.6]} />
        <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.8} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, -0.03]}>
        <planeGeometry args={[3.3, 2.7]} />
        <meshBasicMaterial color={hovered ? "#00d4ff" : "#7c3aed"} transparent opacity={hovered ? 0.3 : 0.08} />
      </mesh>

      <Text position={[0, 0.6, 0.01]} fontSize={0.24} color="#e2e8f0" anchorX="center">
        {title}
      </Text>
      <Text position={[0, 0.1, 0.01]} fontSize={0.11} color="#94a3b8" anchorX="center" maxWidth={2.8} textAlign="center">
        {description}
      </Text>
      <Text position={[0, -0.5, 0.01]} fontSize={0.09} color="#00d4ff" anchorX="center" maxWidth={2.8} textAlign="center">
        {techStack}
      </Text>
      <Text position={[0, -0.9, 0.01]} fontSize={0.1} color={hovered ? "#00d4ff" : "#64748b"} anchorX="center">
        Click to explore →
      </Text>
    </group>
  );
}

interface ProjectsSectionProps {
  currentSection: number;
}

// NOTE: this component no longer renders the detail modal itself. Clicking a
// card just dispatches a window event; the actual modal lives in
// ProjectModal.tsx, which is a plain DOM component rendered OUTSIDE <Canvas>
// (as a sibling, not a child) in your top-level layout/App file.
//
// Why: this component runs inside <Canvas>, which uses react-three-fiber's
// own custom renderer, not react-dom. A `ReactDOM.createPortal(..., document.body)`
// called from in here has to cross that renderer boundary, and mounting /
// unmounting it repeatedly (every open/close) is what caused the cascading
// "node is not a child of this node" errors on every element inside the
// modal. Keeping the modal entirely outside <Canvas> avoids that boundary
// altogether — no portal needed there at all.
export default function ProjectsSection({ currentSection }: ProjectsSectionProps) {
  const { scale } = useResponsiveScale();
  return (
    <group position={[0, 0, SECTION_Z]}>
      <group scale={scale}>
      <pointLight position={[0, 4, 2]} intensity={3} color="#00d4ff" distance={25} />
      <pointLight position={[5, -2, -2]} intensity={2} color="#7c3aed" distance={20} />
      <pointLight position={[-5, 2, -3]} intensity={1.5} color="#00d4ff" distance={15} />

      <Text position={[0, 4.5, 0]} fontSize={0.8} color="#00d4ff" anchorX="center">
        PROJECTS
      </Text>
      <Text position={[0, 3.6, 0]} fontSize={0.18} color="#94a3b8" anchorX="center" maxWidth={8} textAlign="center">
        Stellar applications launched into production orbit
      </Text>

      <Float speed={0.4} floatIntensity={0.06}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            index={i}
            position={project.position}
            rotation={project.rotation}
            title={project.title}
            description={project.description}
            techStack={project.techStack.slice(0, 4).join(" · ")}
            onClick={() => {
              if (currentSection === 3) {
                window.dispatchEvent(new CustomEvent("openProjectModal", { detail: i }));
              }
            }}
          />
        ))}
      </Float>

      {/* Subtle space atmosphere */}
      <CosmicDust position={[-6, -1, -3]} color="#5a3a7a" count={50} radius={2} opacity={0.05} />
      <StarCluster position={[6, 3, -4]} count={35} spread={1.5} color="#88bbdd" opacity={0.1} />
      </group>
    </group>
  );
}
