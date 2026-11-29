"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import * as THREE from "three";

// Individual rotating icosahedron with inner glow core
function NeuralMesh({ mousePos, scrollProgress }: { mousePos: { x: number; y: number }; scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  // Generate node vertices from icosahedron geometry
  const { positions, originalPositions } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2.3, 2);
    const pos = geo.attributes.position.array as Float32Array;
    return {
      positions: pos.slice(),
      originalPositions: pos.slice(),
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth continuous auto rotation
    groupRef.current.rotation.y += delta * 0.18;
    groupRef.current.rotation.x += delta * 0.08;

    // Mouse Parallax tilt: smooth interpolation towards target
    const targetRotX = mousePos.y * 0.45;
    const targetRotY = mousePos.x * 0.45;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.04);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.04);

    // Scroll reaction: scale down slightly & shift slightly with scroll
    const scrollScale = Math.max(0.65, 1 - scrollProgress * 0.5);
    const targetZ = -scrollProgress * 2.5;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, scrollScale, 0.06)
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.06);

    // Subtle breathing pulse on the inner mesh
    if (innerRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.06;
      innerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef} position={[1.2, 0, 0]}>
      {/* Outer Wireframe Icosahedron */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[2.3, 2]} />
        <meshStandardMaterial
          wireframe
          color="#22D3EE"
          emissive="#0891B2"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Inner Glowing Crystal Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#818CF8"
          emissive="#6366F1"
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
          wireframe={false}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Vertex Data Nodes (Floating Points) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          color="#38BDF8"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Satellite Node Orbit 1 */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <Sphere args={[0.08, 16, 16]} position={[2.7, 1.2, 0.8]}>
          <meshBasicMaterial color="#22D3EE" />
        </Sphere>
      </Float>

      {/* Satellite Node Orbit 2 */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={2}>
        <Sphere args={[0.1, 16, 16]} position={[-2.4, -1.5, 1.1]}>
          <meshBasicMaterial color="#A78BFA" />
        </Sphere>
      </Float>

      {/* Satellite Node Orbit 3 */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
        <Sphere args={[0.07, 16, 16]} position={[1.8, -2.1, -1.2]}>
          <meshBasicMaterial color="#38BDF8" />
        </Sphere>
      </Float>
    </group>
  );
}

// Particle field of glowing data nodes in space
function FloatingDataNodes({ count = 90 }: { count?: number }) {
  const points = useMemo(() => {
    const coords = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cyan = new THREE.Color("#22D3EE");
    const violet = new THREE.Color("#818CF8");
    const white = new THREE.Color("#E0F2FE");

    for (let i = 0; i < count; i++) {
      coords[i * 3] = (Math.random() - 0.5) * 16;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 12;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      const mixed = Math.random() > 0.5 ? cyan : Math.random() > 0.5 ? violet : white;
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }
    return { coords, colors };
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.02;
    pointsRef.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.coords.length / 3}
          array={points.coords}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={points.colors.length / 3}
          array={points.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, scrollY / (window.innerHeight * 1.5)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 z-0 bg-[#06080F]">
        <div className="absolute inset-0 bg-radial-gradient opacity-40" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        {/* Subtle Atmospheric Fog */}
        <fog attach="fog" args={["#06080F", 5, 14]} />

        {/* Ambient & Directional Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#38BDF8" />
        <pointLight position={[-4, -3, 2]} intensity={1.5} color="#818CF8" />
        <pointLight position={[2, 3, -1]} intensity={1.0} color="#22D3EE" />

        <React.Suspense fallback={null}>
          <NeuralMesh mousePos={mousePos} scrollProgress={scrollProgress} />
          <FloatingDataNodes count={120} />
        </React.Suspense>
      </Canvas>

      {/* Vignette Overlay & Soft Radial Glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#06080F]/30 to-[#06080F]" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-violet-600/15 blur-[140px]" />
    </div>
  );
}
