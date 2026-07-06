import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Html, useTexture } from "@react-three/drei";
import * as THREE from "three";
import heroImg from "@/assets/hero-desktop.jpg";
import { CosmicDust, VolumetricNebula } from "./SpaceElements";

function DesktopPlane() {
  const texture = useTexture(heroImg);
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ pointer }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, pointer.x * 0.12, 0.04);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -pointer.y * 0.08, 0.04);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.4}>
      <mesh ref={meshRef} position={[0, 0.8, 0]}>
        <planeGeometry args={[4.5, 3.2]} />
        <meshStandardMaterial map={texture} transparent opacity={0.95} side={THREE.DoubleSide} />
      </mesh>
      {/* Subtle glow frame */}
      <mesh position={[0, 0.8, -0.02]}>
        <planeGeometry args={[4.7, 3.4]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.08} />
      </mesh>
    </Float>
  );
}

function GlassSphere() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={ref} position={[5, 2, -2]}>
        <icosahedronGeometry args={[0.7, 3]} />
        <meshPhysicalMaterial color="#00d4ff" transmission={0.9} roughness={0.1} thickness={1.5} ior={2.4} transparent opacity={0.3} />
      </mesh>
    </Float>
  );
}

function GlassOctahedron() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * -0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
      <mesh ref={ref} position={[-5, -0.5, -2]}>
        <octahedronGeometry args={[0.5, 2]} />
        <meshPhysicalMaterial color="#7c3aed" transmission={0.8} roughness={0.15} thickness={1} ior={2} transparent opacity={0.25} />
      </mesh>
    </Float>
  );
}

// ---------------------------------------------------------------------------
// Word-by-word typewriter hook
// - loop: true  -> types a phrase, pauses, deletes it, moves to the next phrase, repeats
// - loop: false -> types the (single) phrase once and stops (used for the summary line)
// ---------------------------------------------------------------------------
function useTypewriter(
  phrases: string[],
  {
    typingSpeed = 130,
    deletingSpeed = 50,
    pauseDuration = 1600,
    loop = true,
  }: { typingSpeed?: number; deletingSpeed?: number; pauseDuration?: number; loop?: boolean } = {}
) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const words = phrases[phraseIndex].split(" ");
  const text = words.slice(0, wordCount).join(" ");

  useEffect(() => {
    if (isDone) return;

    // Fully typed current phrase
    if (!isDeleting && wordCount === words.length) {
      const isLastPhrase = phraseIndex === phrases.length - 1;
      if (!loop && isLastPhrase) {
        setIsDone(true);
        return;
      }
      const t = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(t);
    }

    // Typing forward, one word at a time
    if (!isDeleting) {
      const t = setTimeout(() => setWordCount((c) => c + 1), typingSpeed);
      return () => clearTimeout(t);
    }

    // Deleting, one word at a time
    if (isDeleting && wordCount > 0) {
      const t = setTimeout(() => setWordCount((c) => c - 1), deletingSpeed);
      return () => clearTimeout(t);
    }

    // Fully deleted -> advance to next phrase
    const t = setTimeout(() => {
      setIsDeleting(false);
      setPhraseIndex((p) => (p + 1) % phrases.length);
    }, 300);
    return () => clearTimeout(t);
  }, [wordCount, isDeleting, phraseIndex, words.length, phrases.length, typingSpeed, deletingSpeed, pauseDuration, loop, isDone]);

  return { text, isDone };
}

// Rotating role titles, pulled from the resume's experience & impact
const ROLES = [
  "MERN Stack Developer",
  "SaaS Platform Architect",
  "Real-Time Systems Engineer",
  "API Performance Specialist",
];

// One-time summary reveal, pulled from the resume's professional summary
const SUMMARY =
  "2+ years shipping scalable SaaS platforms across healthcare, fitness, advertising & matrimony — architecting microservices, cutting API latency by ~90% through MongoDB optimization, and building secure JWT/RBAC auth, Razorpay & Stripe payments, and real-time Socket.io systems.";

function TypingText() {
  const { text: roleText } = useTypewriter(ROLES, {
    typingSpeed: 90,
    deletingSpeed: 40,
    pauseDuration: 1500,
    loop: true,
  });

  const { text: summaryText, isDone: summaryDone } = useTypewriter([SUMMARY], {
    typingSpeed: 40,
    loop: false,
  });

  return (
    <Html position={[0, -2.2, 0]} center>
      <div className="text-center pointer-events-auto select-none" style={{ width: '500px' }}>
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-3">
          <span className="text-glow" style={{ color: 'hsl(190 100% 50%)' }}>Gokul S Kumar</span>
        </h1>
        <div className="font-mono-alt text-base md:text-lg mt-3 min-h-[1.75rem]" style={{ color: 'hsl(220 10% 50%)' }}>
          {roleText}
          <span className="inline-block animate-pulse">▍</span>
        </div>
        <p className="font-mono-alt text-xs mt-3 max-w-md mx-auto leading-relaxed min-h-[4.5em]" style={{ color: 'hsl(220 10% 40%)' }}>
          {summaryText}
          {!summaryDone && <span className="inline-block animate-pulse">▍</span>}
        </p>
        <div className="flex gap-5 mt-6 justify-center">
          <button className="glass-surface neon-border px-7 py-3 rounded-lg font-mono-alt text-xs uppercase tracking-widest hover:scale-105 transition-transform"
            style={{ color: 'hsl(190 100% 50%)' }}
            onClick={() => window.dispatchEvent(new CustomEvent('scrollToSection', { detail: 3 }))}>
            View Projects
          </button>
          <button className="glass-surface px-7 py-3 rounded-lg font-mono-alt text-xs uppercase tracking-widest hover:scale-105 transition-transform"
            style={{ color: 'hsl(260 80% 60%)', border: '1px solid hsl(260 80% 60% / 0.3)' }}
            onClick={() => window.dispatchEvent(new CustomEvent('scrollToSection', { detail: 5 }))}>
            Contact
          </button>
        </div>
      </div>
    </Html>
  );
}

export default function HeroSection() {
  return (
    <group position={[0, 0, 0]}>
      <pointLight position={[3, 3, 2]} intensity={2} color="#00d4ff" distance={15} />
      <pointLight position={[-3, -1, 2]} intensity={1.5} color="#7c3aed" distance={12} />
      <spotLight position={[0, 5, 5]} angle={0.4} penumbra={0.8} intensity={2} color="#ffffff" castShadow />

      <DesktopPlane />
      <GlassSphere />
      <GlassOctahedron />
      <TypingText />

      {/* Subtle atmospheric elements */}
      <VolumetricNebula position={[-7, 3, -5]} color="#0a3a5e" scale={0.8} opacity={0.02} />
      <CosmicDust position={[6, -1, -4]} color="#4a7a9a" count={60} radius={2} opacity={0.06} />
    </group>
  );
}