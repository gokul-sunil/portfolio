import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
import { CosmicDust, OrbitalRing } from "./SpaceElements";
import { useResponsiveScale } from "@/hooks/use-responsive-scale";

const SECTION_Z = -60;

interface SkillCardProps {
  position: [number, number, number];
  category: string;
  skills: string[];
  color: string;
  index: number;
}

function SkillCard({ position, category, skills, color, index }: SkillCardProps) {
  const ref = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime() + index * 1.5;
      ref.current.position.y = position[1] + Math.sin(t * 0.6) * 0.12;
      ref.current.rotation.y = THREE.MathUtils.lerp(
        ref.current.rotation.y,
        hovered ? 0 : Math.sin(t * 0.3) * 0.06,
        0.05
      );
    }
  });

  return (
    <group
      ref={ref}
      position={position}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <mesh>
        <planeGeometry args={[2.8, 3.2]} />
        <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.75} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[2.9, 3.3]} />
        <meshBasicMaterial color={color} transparent opacity={hovered ? 0.25 : 0.08} />
      </mesh>

      {/* Icon/symbol */}
      <mesh position={[0, 1.1, 0.01]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      <Text position={[0, 0.7, 0.01]} fontSize={0.2} color={color} anchorX="center" anchorY="middle">
        {category}
      </Text>

      {skills.map((skill, i) => (
        <Text
          key={skill}
          position={[0, 0.2 - i * 0.32, 0.01]}
          fontSize={0.14}
          color="#e2e8f0"
          anchorX="center"
          anchorY="middle"
        >
          {skill}
        </Text>
      ))}
    </group>
  );
}

// Every skill below is pulled from the resume / what you told me directly —
// nothing invented (PostgreSQL, Mongoose, OAuth, CI/CD from the old list
// weren't real, so those are gone; Docker on its own overstated it too —
// swapped for the deployment platforms you actually use).
//
// Layout: clean 2-row x 3-column grid. Same x per column in both rows and
// the same z within each row, so it actually reads as two aligned rows
// instead of a scattered cloud — the earlier version varied z and y per
// card individually, which is what broke the alignment.
const skillCategories = [
  // Row 1
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    color: "#00d4ff",
    position: [-4.2, 1.5, 0] as [number, number, number],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Microservices"],
    color: "#7c3aed",
    position: [0, 1.5, 0] as [number, number, number],
  },
  {
    category: "Database",
    skills: ["MongoDB", "Redis", "Aggregation Pipelines", "Compound Indexing"],
    color: "#00d4ff",
    position: [4.2, 1.5, 0] as [number, number, number],
  },
  // Row 2
  {
    category: "Auth & Security",
    skills: ["JWT", "RBAC", "OTP Auth", "Rate Limiting"],
    color: "#7c3aed",
    position: [-4.2, -1.9, -0.6] as [number, number, number],
  },
  {
    category: "Real-Time & Payments",
    skills: ["Socket.io", "WebSockets", "Razorpay", "Stripe"],
    color: "#00d4ff",
    position: [0, -1.9, -0.6] as [number, number, number],
  },
  {
    category: "DevOps & Deployment",
    skills: ["Docker Compose", "Vercel", "Render", "Git", "Postman"],
    color: "#7c3aed",
    position: [4.2, -1.9, -0.6] as [number, number, number],
  },
];

export default function SkillsSection() {
  const { scale } = useResponsiveScale();
  return (
    <group position={[0, 0, SECTION_Z]}>
      <group scale={scale}>
      <pointLight position={[0, 4, 3]} intensity={3} color="#00d4ff" distance={25} />
      <pointLight position={[-4, -1, -2]} intensity={2} color="#7c3aed" distance={18} />
      <pointLight position={[4, 2, -1]} intensity={1.5} color="#00d4ff" distance={15} />

      <Text position={[0, 4.2, 0]} fontSize={0.8} color="#00d4ff" anchorX="center">
        SKILLS
      </Text>
      <Text position={[0, 3.3, 0]} fontSize={0.18} color="#94a3b8" anchorX="center" maxWidth={8} textAlign="center">
        Technologies powering my cosmic development journey
      </Text>

      <Float speed={0.5} floatIntensity={0.08}>
        {skillCategories.map((cat, i) => (
          <SkillCard
            key={cat.category}
            index={i}
            position={cat.position}
            category={cat.category}
            skills={cat.skills}
            color={cat.color}
          />
        ))}
      </Float>

      {/* Subtle space atmosphere */}
      <OrbitalRing position={[0, -3, -1]} radius={6} count={50} color="#4a7a9a" tilt={0.4} opacity={0.06} />
      <CosmicDust position={[-6, -2, -3]} color="#4a8aaa" count={40} radius={1.5} opacity={0.05} />
      <CosmicDust position={[6, 3, -2]} color="#5a3a7a" count={35} radius={1.2} opacity={0.05} />
      </group>
    </group>
  );
}
