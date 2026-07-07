import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
import { CosmicDust, StarCluster, OrbitalRing } from "./SpaceElements";
import { useResponsiveScale } from "@/hooks/use-responsive-scale";

const SECTION_Z = -120;

// How far the card is offset from the node along X.
// Must clear the node's glow halo radius (0.35) plus half the
// card width (2.25) so the card never overlaps the node/year text.
const CARD_OFFSET_X = 3.2;
const CARD_WIDTH = 4.5;
const CARD_HEIGHT = 2.2;

interface TimelineNodeProps {
  position: [number, number, number];
  title: string;
  subtitle: string;
  year: string;
  description: string;
  highlights: string[];
  color: string;
}

function TimelineNode({ position, title, subtitle, year, description, highlights, color }: TimelineNodeProps) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 2 + position[0]) * 0.05);
    }
  });

  return (
    <group position={position}>
      {/* Glowing node */}
      <mesh ref={ref}>
        <dodecahedronGeometry args={[0.2, 0]} />
        <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Glow halo */}
      <mesh>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} />
      </mesh>

      {/* Year label — sits to the left of the node, clear of the halo */}
      <Text position={[-0.6, 0, 0]} fontSize={0.18} color={color} anchorX="right">
        {year}
      </Text>

      {/* Short connector line from node to card */}
      <mesh position={[(CARD_OFFSET_X - CARD_WIDTH / 2) / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.006, 0.006, CARD_OFFSET_X - CARD_WIDTH / 2 - 0.35, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>

      {/* Content card — offset far enough right that it never overlaps the node */}
      <group position={[CARD_OFFSET_X, 0, 0]}>
        <mesh>
          <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
          <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.7} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[CARD_WIDTH + 0.1, CARD_HEIGHT + 0.1]} />
          <meshBasicMaterial color={color} transparent opacity={0.06} />
        </mesh>

        <Text position={[-1.9, 0.7, 0.01]} fontSize={0.22} color="#e2e8f0" anchorX="left">
          {title}
        </Text>
        <Text position={[-1.9, 0.4, 0.01]} fontSize={0.15} color={color} anchorX="left">
          {subtitle}
        </Text>
        <Text position={[-1.9, 0.1, 0.01]} fontSize={0.1} color="#64748b" anchorX="left" maxWidth={CARD_WIDTH - 0.5}>
          {description}
        </Text>
        {highlights.map((h, i) => (
          <Text key={i} position={[-1.9, -0.2 - i * 0.22, 0.01]} fontSize={0.09} color="#94a3b8" anchorX="left" maxWidth={CARD_WIDTH - 0.5}>
            ◆ {h}
          </Text>
        ))}
      </group>
    </group>
  );
}

// Both roles are the same company on the resume (Scipy Technologies) — the
// internship led straight into the full-time MERN Stack Developer role, so
// this is a promotion timeline, not two separate employers.
const timeline = [
  {
    title: "MERN Stack Developer",
    subtitle: "Scipy Technologies",
    year: "Jul 2024 – Present",
    description: "Engineering 4+ scalable SaaS apps with microservices architecture",
    highlights: [
      "Architected JWT/RBAC auth across a 9-microservice healthcare platform",
      "Cut API response times ~90% via aggregation tuning & compound indexing",
      "Integrated Razorpay & Stripe payments across multiple SaaS products",
      "Built Socket.io real-time systems for bookings & live alerts",
    ],
    color: "#00d4ff",
  },
  {
    title: "Software Development Intern",
    subtitle: "Scipy Technologies",
    year: "Nov 2023 – Jun 2024",
    description: "Built React components, REST APIs & MongoDB schemas for client projects",
    highlights: [
      "Built reusable React.js components across multiple client projects",
      "Debugged production issues & participated in code reviews",
      "Maintained Git version control & supported live deployments",
    ],
    color: "#7c3aed",
  },
];

export default function ExperienceSection() {
  const { scale } = useResponsiveScale();
  return (
    <group position={[0, 0, SECTION_Z]}>
      <group scale={scale}>
      <pointLight position={[0, 3, 3]} intensity={3} color="#00d4ff" distance={20} />
      <pointLight position={[-3, -1, 0]} intensity={2} color="#7c3aed" distance={15} />

      <Text position={[0, 4.2, 0]} fontSize={0.8} color="#00d4ff" anchorX="center">
        EXPERIENCE
      </Text>
      <Text position={[0, 3.3, 0]} fontSize={0.18} color="#94a3b8" anchorX="center" maxWidth={8} textAlign="center">
        My trajectory through the development cosmos
      </Text>

      <Float speed={1} floatIntensity={0.08}>
        {timeline.map((item, i) => (
          <TimelineNode
            key={i}
            position={[-0.5, 1.5 - i * 3.5, -i * 1.5]}
            title={item.title}
            subtitle={item.subtitle}
            year={item.year}
            description={item.description}
            highlights={item.highlights}
            color={item.color}
          />
        ))}
      </Float>

      {/* Connecting beam */}
      <mesh position={[-0.5, 0, -0.5]} rotation={[0.15, 0, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 5, 8]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} />
      </mesh>

      {/* Subtle space atmosphere */}
      <OrbitalRing position={[6, 2, -3]} radius={2} count={40} color="#4a7a9a" tilt={0.5} opacity={0.06} />
      <CosmicDust position={[-6, -2, -2]} color="#5a3a7a" count={40} radius={1.5} opacity={0.05} />
      <StarCluster position={[5, -2, -4]} count={30} spread={1.2} color="#88aacc" opacity={0.1} />
      </group>
    </group>
  );
}