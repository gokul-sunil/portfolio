import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Deep space dust — very fine, very subtle particle field */
export function CosmicDust({ position, color, count = 200, radius = 4, opacity = 0.12 }: {
  position: [number, number, number];
  color: string;
  count?: number;
  radius?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Points>(null!);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Gaussian-like distribution for natural clustering
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.pow(Math.random(), 0.3);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6; // Flatten slightly
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = Math.random() * 0.03 + 0.01;
    }
    return [pos, sz];
  }, [count, radius]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.008;
      ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.003) * 0.02;
    }
  });

  return (
    <points ref={ref} position={position}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/** Volumetric nebula — layered translucent shells for depth */
export function VolumetricNebula({ position, color, secondaryColor, scale = 1, opacity = 0.04 }: {
  position: [number, number, number];
  color: string;
  secondaryColor?: string;
  scale?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.005;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.003) * 0.03;
    }
  });

  const layers = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      radius: (1.5 + i * 0.8) * scale,
      opacity: opacity * (1 - i * 0.15),
      rotX: Math.random() * Math.PI,
      rotY: Math.random() * Math.PI,
      rotZ: Math.random() * Math.PI,
      color: i % 2 === 0 ? color : (secondaryColor || color),
    }));
  }, [color, secondaryColor, scale, opacity]);

  return (
    <group ref={ref} position={position}>
      {layers.map((l, i) => (
        <mesh key={i} rotation={[l.rotX, l.rotY, l.rotZ]}>
          <sphereGeometry args={[l.radius, 24, 24]} />
          <meshBasicMaterial
            color={l.color}
            transparent
            opacity={l.opacity}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Distant star cluster — faint points suggesting galaxies far away */
export function StarCluster({ position, count = 100, spread = 3, color = "#ffffff", opacity = 0.3 }: {
  position: [number, number, number];
  count?: number;
  spread?: number;
  color?: string;
  opacity?: number;
}) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Concentrated center, sparse edges
      const r = spread * Math.pow(Math.random(), 2);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) * 0.3; // Very flat — disc-like
    }
    return pos;
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={ref} position={position} rotation={[0.5, 0.3, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/** Subtle light streak — resembles a distant comet or lens flare */
export function LightStreak({ startPos, direction, speed = 1, color = "#ffffff", length = 1.2 }: {
  startPos: [number, number, number];
  direction: [number, number, number];
  speed?: number;
  color?: string;
  length?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * speed) % 12;
    if (ref.current) {
      const visible = t < 2;
      ref.current.visible = visible;
      if (visible) {
        const progress = t / 2;
        ref.current.position.set(
          startPos[0] + direction[0] * progress * 8,
          startPos[1] + direction[1] * progress * 8,
          startPos[2] + direction[2] * progress * 8
        );
        const fade = Math.sin(progress * Math.PI);
        (ref.current.material as THREE.MeshBasicMaterial).opacity = fade * 0.4;
        ref.current.scale.x = length * (0.5 + fade * 0.5);
      }
    }
  });

  // Orient the plane along the direction
  const angle = Math.atan2(direction[1], direction[0]);

  return (
    <mesh ref={ref} rotation={[0, 0, angle]}>
      <planeGeometry args={[length, 0.003]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/** Orbital ring — thin, elegant ring of particles orbiting a point */
export function OrbitalRing({ position, radius = 3, count = 80, color = "#ffffff", tilt = 0.3, opacity = 0.15 }: {
  position: [number, number, number];
  radius?: number;
  count?: number;
  color?: string;
  tilt?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.1;
      const r = radius + (Math.random() - 0.5) * 0.15;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.05;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return pos;
  }, [count, radius]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={ref} position={position} rotation={[tilt, 0, 0.1]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
