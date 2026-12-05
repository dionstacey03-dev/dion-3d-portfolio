import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { NeuralParticles } from './NeuralParticles';

interface HeroSceneProps {
  theme: 'dark' | 'light';
  isMobile?: boolean;
}

function EnergyCore({ theme }: { theme: 'dark' | 'light' }) {
  const assemblyRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const satelliteRef = useRef<THREE.Group>(null);
  const isDark = theme === 'dark';

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    if (assemblyRef.current) {
      assemblyRef.current.rotation.y = time * 0.16 + pointer.x * 0.16;
      assemblyRef.current.rotation.x = Math.sin(time * 0.18) * 0.08 - pointer.y * 0.12;
    }
    if (innerRef.current) {
      const pulse = 1 + Math.sin(time * 2.2) * 0.045;
      innerRef.current.scale.setScalar(pulse);
    }
    if (satelliteRef.current) satelliteRef.current.rotation.y = -time * 0.32;
  });

  const cyan = isDark ? '#42dcff' : '#0284c7';
  const violet = isDark ? '#b69cff' : '#7c3aed';
  const ice = isDark ? '#d8f7ff' : '#eff6ff';

  return (
    <group>
      <group ref={assemblyRef}>
        {/* Soft energy halo behind the core */}
        <mesh>
          <sphereGeometry args={[1.58, 32, 32]} />
          <meshBasicMaterial color={cyan} transparent opacity={isDark ? 0.055 : 0.075} />
        </mesh>

        {/* Faceted crystalline shell */}
        <Float speed={1.25} rotationIntensity={0.12} floatIntensity={0.22}>
          <mesh>
            <icosahedronGeometry args={[1.28, 1]} />
            <meshPhysicalMaterial
              color={isDark ? '#087fae' : '#60a5fa'}
              metalness={0.62}
              roughness={0.2}
              transmission={0.22}
              thickness={0.8}
              clearcoat={1}
              clearcoatRoughness={0.12}
              transparent
              opacity={0.78}
              flatShading
            />
          </mesh>
          <mesh scale={1.012}>
            <icosahedronGeometry args={[1.28, 1]} />
            <meshBasicMaterial color={cyan} wireframe transparent opacity={0.34} />
          </mesh>
        </Float>

        {/* Luminous inner nucleus */}
        <mesh ref={innerRef}>
          <sphereGeometry args={[0.58, 48, 48]} />
          <meshPhysicalMaterial
            color={ice}
            emissive={cyan}
            emissiveIntensity={isDark ? 2.3 : 1.15}
            metalness={0.12}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
        <mesh scale={0.73}>
          <sphereGeometry args={[0.58, 32, 32]} />
          <meshBasicMaterial color={violet} wireframe transparent opacity={0.4} />
        </mesh>

        {/* Three precision orbital rings */}
        <mesh rotation={[Math.PI / 2.7, 0.15, 0.12]}>
          <torusGeometry args={[1.82, 0.022, 12, 160]} />
          <meshStandardMaterial color={violet} emissive={violet} emissiveIntensity={isDark ? 1.9 : 0.8} metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh rotation={[0.42, 0.1, Math.PI / 2.25]}>
          <torusGeometry args={[1.58, 0.012, 10, 140]} />
          <meshStandardMaterial color={cyan} emissive={cyan} emissiveIntensity={isDark ? 2.2 : 1} />
        </mesh>
        <mesh rotation={[1.1, 0.5, -0.5]}>
          <torusGeometry args={[2.02, 0.008, 8, 160]} />
          <meshBasicMaterial color={ice} transparent opacity={0.55} />
        </mesh>

        {/* Tiny orbit markers */}
        <group ref={satelliteRef}>
          {[0, 1, 2].map((index) => {
            const angle = (index / 3) * Math.PI * 2;
            const radius = 1.82;
            return (
              <group key={index} position={[Math.cos(angle) * radius, Math.sin(angle) * radius * 0.52, Math.sin(angle) * radius * 0.72]}>
                <mesh>
                  <sphereGeometry args={[0.075, 20, 20]} />
                  <meshBasicMaterial color={index === 1 ? violet : cyan} />
                </mesh>
                <pointLight color={index === 1 ? violet : cyan} intensity={0.7} distance={1.4} />
              </group>
            );
          })}
        </group>
      </group>

      {/* Floating translucent interface tiles */}
      <Float speed={1.1} rotationIntensity={0.16} floatIntensity={0.35}>
        <group position={[-2.28, 1.2, -0.55]} rotation={[0.08, 0.28, -0.12]}>
          <mesh>
            <boxGeometry args={[1.12, 0.72, 0.035]} />
            <meshPhysicalMaterial color={cyan} metalness={0.35} roughness={0.22} transmission={0.35} transparent opacity={0.7} />
          </mesh>
          <mesh position={[0, 0.22, 0.025]}>
            <boxGeometry args={[0.68, 0.025, 0.008]} />
            <meshBasicMaterial color={ice} transparent opacity={0.8} />
          </mesh>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[-0.28 + i * 0.18, -0.12, 0.03]}>
              <boxGeometry args={[0.09, 0.12 + i * 0.045, 0.012]} />
              <meshBasicMaterial color={i === 2 ? violet : ice} transparent opacity={0.72} />
            </mesh>
          ))}
        </group>
      </Float>

      <Float speed={1.35} rotationIntensity={0.14} floatIntensity={0.42}>
        <group position={[2.28, -1.05, 0.25]} rotation={[-0.12, -0.24, 0.1]}>
          <mesh>
            <boxGeometry args={[0.94, 0.66, 0.04]} />
            <meshPhysicalMaterial color={violet} metalness={0.38} roughness={0.2} transmission={0.28} transparent opacity={0.68} />
          </mesh>
          <mesh position={[0, 0.2, 0.03]}>
            <boxGeometry args={[0.54, 0.022, 0.01]} />
            <meshBasicMaterial color={ice} transparent opacity={0.8} />
          </mesh>
          <mesh position={[-0.16, -0.07, 0.03]}>
            <torusGeometry args={[0.12, 0.018, 8, 36]} />
            <meshBasicMaterial color={cyan} />
          </mesh>
          <mesh position={[0.18, -0.09, 0.03]}>
            <boxGeometry args={[0.28, 0.025, 0.01]} />
            <meshBasicMaterial color={ice} transparent opacity={0.6} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export function HeroScene({ theme, isMobile = false }: HeroSceneProps) {
  const isDark = theme === 'dark';
  const cyan = isDark ? '#38bdf8' : '#0284c7';

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={isMobile ? [1, 1.25] : [1, 1.6]}
        performance={{ min: 0.65 }}
      >
        <ambientLight intensity={isDark ? 0.42 : 0.85} />
        <directionalLight position={[5, 7, 5]} intensity={isDark ? 1.35 : 1.8} color={isDark ? '#d9f5ff' : '#ffffff'} />
        <pointLight position={[-4, 2, 2]} intensity={isDark ? 1.5 : 0.7} color={isDark ? '#8b5cf6' : '#7c3aed'} />
        <pointLight position={[3, -3, 3]} intensity={isDark ? 1.8 : 0.9} color={cyan} />
        {!isMobile && <NeuralParticles theme={theme} count={180} />}
        <EnergyCore theme={theme} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.42}
          maxPolarAngle={Math.PI / 1.55}
          minPolarAngle={Math.PI / 3.1}
        />
      </Canvas>
    </div>
  );
}
