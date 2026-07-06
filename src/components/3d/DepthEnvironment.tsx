import { CosmicDust, VolumetricNebula, StarCluster, LightStreak, OrbitalRing } from "./SpaceElements";

export default function DepthEnvironment() {
  return (
    <group>
      {/* Deep volumetric nebulae — very subtle, atmospheric */}
      <VolumetricNebula position={[-8, 3, -20]} color="#0a4a6e" secondaryColor="#1a1a4e" scale={1.5} opacity={0.025} />
      <VolumetricNebula position={[10, -4, -50]} color="#2a1a4e" secondaryColor="#0a2a4e" scale={2} opacity={0.02} />
      <VolumetricNebula position={[-6, 2, -80]} color="#0a3a5e" scale={1.8} opacity={0.018} />
      <VolumetricNebula position={[8, -3, -110]} color="#1a0a3e" secondaryColor="#0a2a4e" scale={2.2} opacity={0.015} />
      <VolumetricNebula position={[-5, 4, -140]} color="#0a4a6e" scale={1.5} opacity={0.02} />
      <VolumetricNebula position={[6, 1, -165]} color="#2a1a5e" scale={1.8} opacity={0.018} />

      {/* Cosmic dust clouds — fine particles scattered throughout */}
      <CosmicDust position={[-10, 2, -15]} color="#4a8aaa" count={150} radius={5} opacity={0.08} />
      <CosmicDust position={[8, -2, -40]} color="#6a4a8a" count={120} radius={4} opacity={0.06} />
      <CosmicDust position={[-7, 3, -70]} color="#4a7a9a" count={130} radius={4.5} opacity={0.07} />
      <CosmicDust position={[9, -4, -100]} color="#5a3a7a" count={100} radius={3.5} opacity={0.06} />
      <CosmicDust position={[-6, 1, -130]} color="#4a8aaa" count={110} radius={4} opacity={0.05} />
      <CosmicDust position={[7, 3, -155]} color="#6a4a8a" count={90} radius={3} opacity={0.06} />

      {/* Distant star clusters — suggest depth and galaxies */}
      <StarCluster position={[-12, 5, -25]} count={60} spread={2} color="#88bbdd" opacity={0.2} />
      <StarCluster position={[14, -3, -55]} count={80} spread={2.5} color="#aa88cc" opacity={0.15} />
      <StarCluster position={[-10, 4, -85]} count={50} spread={1.8} color="#88aacc" opacity={0.18} />
      <StarCluster position={[12, 5, -115]} count={70} spread={2.2} color="#9988bb" opacity={0.12} />
      <StarCluster position={[-8, -3, -145]} count={55} spread={2} color="#88bbdd" opacity={0.15} />

      {/* Orbital rings — elegant, thin particle rings */}
      <OrbitalRing position={[-10, -3, -30]} radius={4} count={60} color="#4a8aaa" tilt={0.4} opacity={0.08} />
      <OrbitalRing position={[12, 2, -65]} radius={5} count={70} color="#6a4a8a" tilt={0.6} opacity={0.06} />
      <OrbitalRing position={[-8, 4, -95]} radius={3.5} count={50} color="#4a7a9a" tilt={0.3} opacity={0.07} />
      <OrbitalRing position={[10, -2, -130]} radius={4.5} count={65} color="#5a3a7a" tilt={0.5} opacity={0.06} />

      {/* Light streaks — subtle shooting stars */}
      <LightStreak startPos={[8, 5, -20]} direction={[-1, -0.3, -0.5]} speed={0.3} color="#aaddff" length={1.5} />
      <LightStreak startPos={[-7, 4, -60]} direction={[1, -0.4, -0.3]} speed={0.2} color="#ccbbff" length={1.2} />
      <LightStreak startPos={[6, 3, -100]} direction={[-1, -0.2, -0.4]} speed={0.25} color="#aaddff" length={1.8} />
      <LightStreak startPos={[-5, 5, -140]} direction={[1, -0.5, -0.2]} speed={0.15} color="#ccbbff" length={1} />
    </group>
  );
}
