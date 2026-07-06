import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Html } from "@react-three/drei";
import * as THREE from "three";
import { CosmicDust, VolumetricNebula } from "./SpaceElements";

const SECTION_Z = -150;

interface ContactSectionProps {
  currentSection: number;
}

export default function ContactSection({ currentSection }: ContactSectionProps) {
  const isActive = currentSection === 5;

  return (
    <group position={[0, 0, SECTION_Z]}>
      <pointLight position={[0, 3, 3]} intensity={4} color="#00d4ff" distance={25} />
      <pointLight position={[3, -1, -2]} intensity={2.5} color="#7c3aed" distance={20} />

      <Text position={[0, 4.2, 0]} fontSize={0.8} color="#00d4ff" anchorX="center">
        LET'S CONNECT
      </Text>
      <Text position={[0, 3.3, 0]} fontSize={0.2} color="#94a3b8" anchorX="center" maxWidth={8} textAlign="center">
        Ready to create something extraordinary? Let's build the future together.
      </Text>

      {/* Contact info cards */}
      <Float speed={1.5} floatIntensity={0.1}>
        <group position={[-2.8, 1.5, 0]}>
          <mesh>
            <planeGeometry args={[3, 0.8]} />
            <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, 0, -0.01]}>
            <planeGeometry args={[3.1, 0.9]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.06} />
          </mesh>
          <Text position={[0, 0.1, 0.01]} fontSize={0.1} color="#00d4ff" anchorX="center">
            ✉ EMAIL
          </Text>
          <Text position={[0, -0.15, 0.01]} fontSize={0.11} color="#94a3b8" anchorX="center">
            gokulskumar2015@gmail.com
          </Text>
        </group>

        <group position={[2.8, 1.5, 0]}>
          <mesh>
            <planeGeometry args={[3, 0.8]} />
            <meshPhysicalMaterial color="#0a0e1a" transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, 0, -0.01]}>
            <planeGeometry args={[3.1, 0.9]} />
            <meshBasicMaterial color="#7c3aed" transparent opacity={0.06} />
          </mesh>
          <Text position={[0, 0.1, 0.01]} fontSize={0.1} color="#7c3aed" anchorX="center">
            ✆ PHONE
          </Text>
          <Text position={[0, -0.15, 0.01]} fontSize={0.11} color="#94a3b8" anchorX="center">
            +91 9567951490
          </Text>
        </group>
      </Float>

      {/* Contact form - only on active section */}
      {isActive && (
        <Html center position={[0, -0.8, 0]}>
          <form className="glass-surface rounded-xl p-6 w-[380px] pointer-events-auto" style={{ border: '1px solid hsl(190 100% 50% / 0.15)' }}
            onSubmit={(e) => e.preventDefault()}>
            <h3 className="font-display text-sm font-bold mb-4 text-center" style={{ color: 'hsl(190 100% 50%)' }}>
              ✦ Send a Transmission ✦
            </h3>
            <input type="text" placeholder="Your Name"
              className="w-full mb-3 px-4 py-2.5 rounded-lg font-mono-alt text-xs outline-none focus:shadow-[0_0_15px_hsl(190_100%_50%/0.3)] transition-shadow"
              style={{ background: 'hsl(220 20% 6% / 0.9)', border: '1px solid hsl(220 15% 16%)', color: 'hsl(210 20% 92%)' }} />
            <input type="email" placeholder="Your Email"
              className="w-full mb-3 px-4 py-2.5 rounded-lg font-mono-alt text-xs outline-none focus:shadow-[0_0_15px_hsl(190_100%_50%/0.3)] transition-shadow"
              style={{ background: 'hsl(220 20% 6% / 0.9)', border: '1px solid hsl(220 15% 16%)', color: 'hsl(210 20% 92%)' }} />
            <textarea placeholder="Your Message" rows={4}
              className="w-full mb-3 px-4 py-2.5 rounded-lg font-mono-alt text-xs outline-none resize-none focus:shadow-[0_0_15px_hsl(190_100%_50%/0.3)] transition-shadow"
              style={{ background: 'hsl(220 20% 6% / 0.9)', border: '1px solid hsl(220 15% 16%)', color: 'hsl(210 20% 92%)' }} />
            <button type="submit"
              className="w-full neon-border glass-surface py-2.5 rounded-lg font-mono-alt text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform"
              style={{ color: 'hsl(190 100% 50%)' }}>
              Launch Message
            </button>
          </form>
        </Html>
      )}

      {/* Social links */}
      {isActive && (
        <Html center position={[0, -3.8, 0]}>
          <div className="flex gap-8 pointer-events-auto">
            <a href="https://github.com/gokul-sunil" target="_blank" rel="noopener noreferrer"
              className="font-mono-alt text-xs uppercase tracking-widest hover:scale-110 transition-transform"
              style={{ color: 'hsl(190 100% 50%)' }}>GitHub</a>
            <a href="https://www.linkedin.com/in/gokulskumar/" target="_blank" rel="noopener noreferrer"
              className="font-mono-alt text-xs uppercase tracking-widest hover:scale-110 transition-transform"
              style={{ color: 'hsl(260 80% 60%)' }}>LinkedIn</a>
          </div>
        </Html>
      )}

      {/* Subtle space atmosphere */}
      <VolumetricNebula position={[-6, -2, -3]} color="#0a3a5e" scale={1} opacity={0.018} />
      <CosmicDust position={[6, 3, -4]} color="#5a3a7a" count={50} radius={2} opacity={0.05} />
      <CosmicDust position={[-5, 3, -2]} color="#4a8aaa" count={30} radius={1.2} opacity={0.04} />
    </group>
  );
}
