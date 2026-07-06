import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlesProps {
  count?: number;
}

export default function Particles({ count = 2000 }: ParticlesProps) {
  const ref = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = -Math.random() * 200;

      // Subtle color variation — mostly white/blue-white with occasional warm tones
      const temp = Math.random();
      if (temp < 0.7) {
        // Cool blue-white stars
        col[i * 3] = 0.7 + Math.random() * 0.3;
        col[i * 3 + 1] = 0.75 + Math.random() * 0.25;
        col[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      } else if (temp < 0.9) {
        // Warm yellow-white
        col[i * 3] = 0.95 + Math.random() * 0.05;
        col[i * 3 + 1] = 0.85 + Math.random() * 0.1;
        col[i * 3 + 2] = 0.6 + Math.random() * 0.2;
      } else {
        // Faint blue accent
        col[i * 3] = 0.4 + Math.random() * 0.2;
        col[i * 3 + 1] = 0.6 + Math.random() * 0.2;
        col[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      }
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.003;
      ref.current.rotation.x = Math.sin(Date.now() * 0.00005) * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
