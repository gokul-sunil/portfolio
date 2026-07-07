import { Float, Text, Html } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CosmicDust, StarCluster } from "./SpaceElements";
import { useResponsiveScale } from "@/hooks/use-responsive-scale";

const SECTION_Z = -30;

function FloatingPanel({ position, width = 4, height = 2.5, children }: { 
  position: [number, number, number]; 
  width?: number;
  height?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.8 + position[0]) * 0.1;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.75} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[width + 0.1, height + 0.1]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.06} />
      </mesh>
      <Html position={[0, 0, 0.01]} center transform distanceFactor={5}>
        {children}
      </Html>
    </group>
  );
}

export default function AboutSection() {
  const { scale } = useResponsiveScale();
  return (
    <group position={[0, 0, SECTION_Z]}>
      <group scale={scale}>
      <pointLight position={[0, 3, 2]} intensity={3} color="#00d4ff" distance={20} />
      <pointLight position={[-4, -1, 0]} intensity={2} color="#7c3aed" distance={15} />

      <Text position={[0, 4.2, 0]} fontSize={0.8} color="#00d4ff" anchorX="center">
        ABOUT ME
      </Text>
      <Text position={[0, 3.3, 0]} fontSize={0.18} color="#94a3b8" anchorX="center" maxWidth={8} textAlign="center">
        An engineer building SaaS platforms across the MERN universe
      </Text>

      {/* Main about panel - wider */}
      <Float speed={1} floatIntensity={0.1}>
        <FloatingPanel position={[-2.5, 1, 0]} width={4.5} height={3}>
          <div className="max-w-[360px] pointer-events-none select-none">
            <h3 className="font-display text-sm font-bold mb-2" style={{ color: 'hsl(190 100% 50%)' }}>WHO I AM</h3>
            <p className="font-mono-alt text-[11px] leading-relaxed" style={{ color: 'hsl(220 10% 65%)' }}>
              MERN Stack Developer with 2+ years of experience building scalable SaaS applications, microservices architecture, and secure authentication systems across healthcare, fitness, advertising, and matrimony platforms.
            </p>
            <p className="font-mono-alt text-[10px] leading-relaxed mt-2" style={{ color: 'hsl(220 10% 50%)' }}>
              Focused on performance engineering — cutting API response times by up to 90% through MongoDB optimization, and shipping production systems with real-time features and payment integrations.
            </p>
          </div>
        </FloatingPanel>
      </Float>

      {/* What I do panel */}
      <Float speed={1.2} floatIntensity={0.12}>
        <FloatingPanel position={[2.8, 1, -1]} width={3.5} height={3}>
          <div className="max-w-[280px] pointer-events-none select-none">
            <h3 className="font-display text-sm font-bold mb-2" style={{ color: 'hsl(260 80% 60%)' }}>WHAT I DO</h3>
            <div className="space-y-1.5">
              {["SaaS Platform Development", "Microservices Architecture", "Secure Auth (JWT / RBAC / OTP)", "Real-Time Systems (Socket.io)", "Payment Integration (Razorpay/Stripe)"].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span style={{ color: i % 2 === 0 ? 'hsl(190 100% 50%)' : 'hsl(260 80% 60%)', fontSize: '8px' }}>◆</span>
                  <span className="font-mono-alt text-[10px]" style={{ color: 'hsl(220 10% 60%)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FloatingPanel>
      </Float>

      {/* Stats row */}
      <Float speed={1.2} floatIntensity={0.15}>
        <group>
          {[
            { pos: [-3.2, -2, 0] as [number, number, number], label: "2+", sub: "Years Exp" },
            { pos: [-1.1, -2, 0] as [number, number, number], label: "4+", sub: "Projects" },
            { pos: [1.1, -2, 0] as [number, number, number], label: "SaaS", sub: "Specialist" },
            { pos: [3.2, -2, 0] as [number, number, number], label: "MERN", sub: "Stack" },
          ].map((item, i) => (
            <group key={i} position={item.pos}>
              <mesh>
                <planeGeometry args={[1.8, 1.3]} />
                <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.65} />
              </mesh>
              <mesh position={[0, 0, -0.01]}>
                <planeGeometry args={[1.9, 1.4]} />
                <meshBasicMaterial color={i % 2 === 0 ? "#00d4ff" : "#7c3aed"} transparent opacity={0.08} />
              </mesh>
              <Text position={[0, 0.2, 0.01]} fontSize={0.3} color={i % 2 === 0 ? "#00d4ff" : "#7c3aed"} anchorX="center">
                {item.label}
              </Text>
              <Text position={[0, -0.2, 0.01]} fontSize={0.12} color="#94a3b8" anchorX="center">
                {item.sub}
              </Text>
            </group>
          ))}
        </group>
      </Float>

      {/* Subtle space atmosphere */}
      <CosmicDust position={[-7, 3, -2]} color="#5a3a7a" count={60} radius={2} opacity={0.06} />
      <StarCluster position={[7, 2, -3]} count={40} spread={1.5} color="#88aacc" opacity={0.12} />
      </group>
    </group>
  );
}
